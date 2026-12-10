(function () {
  "use strict";

  function svg(body) {
    return (
      '<svg viewBox="0 0 160 160" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" aria-hidden="true">' +
      body +
      "</svg>"
    );
  }

  var FACE_BASE =
    // 粉色低多边形正面大脸底（脸颊+眼部特写，无渐变、无黑边）
    '<polygon points="48,14 112,14 136,42 140,98 118,136 80,148 42,136 20,98 24,42" fill="#F6AEC0"/>' +
    '<polygon points="48,14 80,14 80,62 24,42" fill="#FBCAD6"/>' +
    '<polygon points="80,14 112,14 136,42 80,62" fill="#F8BAC9"/>' +
    '<polygon points="24,42 80,62 46,104 20,98" fill="#FAC2D0"/>' +
    '<polygon points="136,42 140,98 114,104 80,62" fill="#F09CB2"/>' +
    '<polygon points="20,98 46,104 80,148 42,136" fill="#EE99AF"/>' +
    '<polygon points="140,98 118,136 80,148 114,104" fill="#E589A2"/>' +
    // 左眼
    '<polygon points="42,66 56,58 68,66 66,82 54,88 42,80" fill="#FFFFFF"/>' +
    '<polygon points="47,68 56,63 63,69 62,80 54,84 47,78" fill="#3B3554"/>' +
    '<polygon points="49,68 56,64 59,70 54,74" fill="#5B537D"/>' +
    '<polygon points="58,67 62,69 60,73 56,71" fill="#FFFFFF"/>' +
    // 右眼
    '<polygon points="92,66 104,58 118,66 118,80 106,88 94,82" fill="#FFFFFF"/>' +
    '<polygon points="97,69 104,63 113,68 113,78 106,84 98,80" fill="#3B3554"/>' +
    '<polygon points="99,69 106,64 109,70 104,74" fill="#5B537D"/>' +
    '<polygon points="108,67 112,69 110,73 106,71" fill="#FFFFFF"/>' +
    // 鼻尖与小嘴
    '<polygon points="77,88 83,88 80,96" fill="#E488A0"/>' +
    '<polygon points="70,112 80,117 90,112 80,122" fill="#DC7691"/>';

  var ICONS = {
    // ======================== 上衣 (8) + 长裙 (1) ========================
    // 帽衫：帽兜 + 抽绳 + 袋鼠兜
    thumb_hoodie: svg(
      '<polygon points="52,20 80,14 108,20 116,44 80,50 44,44" fill="{C}"/>' +
        '<polygon points="52,20 80,14 80,36 48,38" fill="{C3}"/>' +
        '<polygon points="58,28 80,24 102,28 96,46 80,50 64,46" fill="{C2}"/>' +
        '<polygon points="62,32 80,29 98,32 92,46 80,49 68,46" fill="#1E141C" opacity="0.22"/>' +
        //  sleeves
        '<polygon points="44,44 20,66 16,118 34,120 46,78" fill="{C}"/>' +
        '<polygon points="20,66 36,52 44,68 24,84" fill="{C3}"/>' +
        '<polygon points="16,112 34,114 34,124 17,122" fill="{C2}"/>' +
        '<polygon points="116,44 140,66 144,118 126,120 114,78" fill="{C2}"/>' +
        '<polygon points="116,44 134,60 124,78 114,68" fill="{C}"/>' +
        '<polygon points="126,114 144,112 143,122 126,124" fill="{C2}"/>' +
        // torso
        '<polygon points="44,44 80,48 116,44 114,132 80,136 46,132" fill="{C}"/>' +
        '<polygon points="44,44 80,48 76,126 46,126" fill="{C3}"/>' +
        '<polygon points="46,124 114,124 114,136 46,136" fill="{C2}"/>' +
        // kangaroo pocket
        '<polygon points="58,92 102,92 108,118 52,118" fill="{C2}"/>' +
        '<polygon points="61,95 99,95 103,115 57,115" fill="{C}"/>' +
        // drawstrings
        '<polygon points="71,48 75,48 74,78 70,78" fill="#FAF6F2"/>' +
        '<polygon points="85,48 89,48 90,78 86,78" fill="#FAF6F2"/>' +
        '<polygon points="69,76 75,76 74,83 70,83" fill="{C2}"/>' +
        '<polygon points="85,76 91,76 90,83 86,83" fill="{C2}"/>'
    ),

    // 风衣：宽翻领 + 腰带扣 + 双排扣 + 长衣摆
    thumb_trench: svg(
      '<polygon points="56,22 80,30 104,22 114,34 80,48 46,34" fill="{C2}"/>' +
        // sleeves
        '<polygon points="46,34 22,58 18,112 34,114 48,70" fill="{C}"/>' +
        '<polygon points="22,58 46,34 46,56 26,76" fill="{C3}"/>' +
        '<polygon points="19,102 35,104 34,112 18,110" fill="{C2}"/>' +
        '<polygon points="114,34 138,58 142,112 126,114 112,70" fill="{C2}"/>' +
        '<polygon points="114,34 134,54 124,72 112,56" fill="{C}"/>' +
        '<polygon points="125,104 141,102 142,110 126,112" fill="{C2}"/>' +
        // long body
        '<polygon points="46,34 114,34 122,142 38,142" fill="{C}"/>' +
        '<polygon points="46,34 80,44 76,142 38,142" fill="{C3}"/>' +
        '<polygon points="80,44 114,34 122,142 76,142" fill="{C}"/>' +
        '<polygon points="76,48 82,48 82,142 76,142" fill="{C2}" opacity="0.45"/>' +
        // wide notched lapels
        '<polygon points="56,22 80,46 66,64 46,42" fill="{C3}"/>' +
        '<polygon points="104,22 114,42 94,64 80,46" fill="{C2}"/>' +
        '<polygon points="62,24 80,44 98,24" fill="#1E141C" opacity="0.20"/>' +
        // double-breasted buttons
        '<polygon points="66,64 72,64 72,70 66,70" fill="#4A3832" opacity="0.55"/>' +
        '<polygon points="88,64 94,64 94,70 88,70" fill="#4A3832" opacity="0.55"/>' +
        '<polygon points="66,98 72,98 72,104 66,104" fill="#4A3832" opacity="0.55"/>' +
        '<polygon points="88,98 94,98 94,104 88,104" fill="#4A3832" opacity="0.55"/>' +
        // waist belt + buckle + hanging tail
        '<polygon points="43,78 117,78 118,89 42,89" fill="{C2}"/>' +
        '<polygon points="73,76 87,76 87,91 73,91" fill="#F8F2E8"/>' +
        '<polygon points="77,80 83,80 83,87 77,87" fill="{C2}"/>' +
        '<polygon points="84,89 93,89 96,114 87,110" fill="{C2}"/>'
    ),

    // T恤：短袖 + 圆领 + 胸前撞色横条
    thumb_top_tee: svg(
      '<polygon points="58,30 80,38 102,30 112,38 142,64 128,84 112,72 112,134 48,134 48,72 32,84 18,64 48,38" fill="{C}"/>' +
        '<polygon points="48,38 80,44 76,134 48,134" fill="{C3}"/>' +
        '<polygon points="18,64 48,38 48,72 32,84" fill="{C3}"/>' +
        '<polygon points="112,38 142,64 128,84 112,72" fill="{C2}"/>' +
        '<polygon points="80,44 112,38 112,134 76,134" fill="{C}"/>' +
        // collar
        '<polygon points="58,30 80,44 102,30 96,26 80,35 64,26" fill="{C2}"/>' +
        '<polygon points="64,26 80,35 96,26 80,30" fill="#1E141C" opacity="0.18"/>' +
        // sporty chest stripe
        '<polygon points="48,74 112,74 112,86 48,86" fill="{C2}"/>' +
        '<polygon points="48,86 112,86 112,92 48,92" fill="#FAF6F2" opacity="0.72"/>'
    ),

    // 衬衫：尖翻领 + 门襟纽扣 + 胸袋 + 长袖
    thumb_top_shirt: svg(
      '<polygon points="46,36 20,62 18,118 34,120 46,74" fill="{C}"/>' +
        '<polygon points="20,62 46,36 46,58 24,80" fill="{C3}"/>' +
        '<polygon points="18,110 34,112 34,120 18,118" fill="{C2}"/>' +
        '<polygon points="114,36 140,62 142,118 126,120 114,74" fill="{C2}"/>' +
        '<polygon points="114,36 134,56 124,74 114,58" fill="{C}"/>' +
        '<polygon points="126,112 142,110 142,118 126,120" fill="{C2}"/>' +
        // body
        '<polygon points="46,36 114,36 114,132 96,138 64,138 46,132" fill="{C}"/>' +
        '<polygon points="46,36 80,42 80,138 64,138 46,132" fill="{C3}"/>' +
        // center placket + buttons
        '<polygon points="75,42 85,42 85,138 75,138" fill="{C2}" opacity="0.55"/>' +
        '<polygon points="78,56 82,56 82,60 78,60" fill="#FFFFFF"/>' +
        '<polygon points="78,74 82,74 82,78 78,78" fill="#FFFFFF"/>' +
        '<polygon points="78,92 82,92 82,96 78,96" fill="#FFFFFF"/>' +
        '<polygon points="78,110 82,110 82,114 78,114" fill="#FFFFFF"/>' +
        // pointed collar
        '<polygon points="60,24 80,42 62,52 50,36" fill="{C3}"/>' +
        '<polygon points="100,24 110,36 98,52 80,42" fill="{C2}"/>' +
        '<polygon points="62,24 98,24 80,40" fill="#1E141C" opacity="0.18"/>' +
        // chest pocket
        '<polygon points="90,62 106,62 106,78 98,82 90,78" fill="{C2}"/>' +
        '<polygon points="92,66 104,66 104,77 98,80 92,77" fill="{C3}"/>'
    ),

    // 毛衣：罗纹圆领/袖口/下摆 + 胸前编织横纹
    thumb_top_sweater: svg(
      '<polygon points="44,40 20,64 16,120 34,122 46,78" fill="{C}"/>' +
        '<polygon points="20,64 44,40 46,64 24,84" fill="{C3}"/>' +
        '<polygon points="16,110 34,112 34,124 17,122" fill="{C2}"/>' +
        '<polygon points="116,40 140,64 144,120 126,122 114,78" fill="{C2}"/>' +
        '<polygon points="116,40 134,58 124,78 114,64" fill="{C}"/>' +
        '<polygon points="126,112 144,110 143,122 126,124" fill="{C2}"/>' +
        // torso
        '<polygon points="44,40 116,40 114,134 46,134" fill="{C}"/>' +
        '<polygon points="44,40 80,44 76,124 46,124" fill="{C3}"/>' +
        // knit horizontal stripe + diamond motifs
        '<polygon points="45,66 115,66 115,78 45,78" fill="#FFF5F7" opacity="0.78"/>' +
        '<polygon points="58,72 64,67 70,72 64,77" fill="{C2}"/>' +
        '<polygon points="74,72 80,67 86,72 80,77" fill="{C2}"/>' +
        '<polygon points="90,72 96,67 102,72 96,77" fill="{C2}"/>' +
        // ribbed collar & hem
        '<polygon points="56,30 80,38 104,30 100,44 80,49 60,44" fill="{C2}"/>' +
        '<polygon points="62,30 80,36 98,30 80,33" fill="#1E141C" opacity="0.20"/>' +
        '<polygon points="46,122 114,122 114,136 46,136" fill="{C2}"/>'
    ),

    // 夹克：立领 + 全开拉链 + 斜插袋 + 收口下摆
    thumb_top_jacket: svg(
      '<polygon points="60,24 100,24 106,38 54,38" fill="{C2}"/>' +
        '<polygon points="64,26 96,26 92,36 68,36" fill="#1E141C" opacity="0.22"/>' +
        // sleeves
        '<polygon points="44,38 20,62 16,118 34,120 46,76" fill="{C}"/>' +
        '<polygon points="20,62 44,38 44,60 24,80" fill="{C3}"/>' +
        '<polygon points="16,110 34,112 34,122 17,120" fill="{C2}"/>' +
        '<polygon points="116,38 140,62 144,118 126,120 114,76" fill="{C2}"/>' +
        '<polygon points="116,38 134,58 124,76 114,60" fill="{C}"/>' +
        '<polygon points="126,112 144,110 143,120 126,122" fill="{C2}"/>' +
        // torso
        '<polygon points="44,38 116,38 114,132 46,132" fill="{C}"/>' +
        '<polygon points="44,38 78,38 78,122 46,122" fill="{C3}"/>' +
        '<polygon points="46,122 114,122 114,134 46,134" fill="{C2}"/>' +
        // zipper line + puller
        '<polygon points="78,38 82,38 82,134 78,134" fill="#ECE8E2"/>' +
        '<polygon points="76,42 84,42 83,51 77,51" fill="#D4CEC6"/>' +
        // slanted welt pockets
        '<polygon points="52,96 68,88 71,94 55,102" fill="{C2}"/>' +
        '<polygon points="108,96 92,88 89,94 105,102" fill="{C2}"/>'
    ),

    // 羽绒服：蓬松轮廓 + 高立领 + 清晰横向绗缝分节
    thumb_top_puffer: svg(
      '<polygon points="58,20 102,20 108,38 52,38" fill="{C3}"/>' +
        '<polygon points="64,22 96,22 92,34 68,34" fill="#1E141C" opacity="0.22"/>' +
        // puffy segmented left sleeve
        '<polygon points="44,38 22,56 16,118 36,120 46,78" fill="{C}"/>' +
        '<polygon points="22,56 44,38 45,58 20,74" fill="{C3}"/>' +
        '<polygon points="18,74 44,64 43,72 18,82" fill="{C2}"/>' +
        '<polygon points="17,96 40,88 39,96 17,104" fill="{C2}"/>' +
        '<polygon points="16,112 36,114 35,122 17,120" fill="{C2}"/>' +
        // puffy segmented right sleeve
        '<polygon points="116,38 138,56 144,118 124,120 114,78" fill="{C2}"/>' +
        '<polygon points="116,38 138,56 140,74 115,58" fill="{C}"/>' +
        '<polygon points="116,64 142,74 142,82 117,72" fill="{C2}"/>' +
        '<polygon points="120,88 143,96 143,104 121,96" fill="{C2}"/>' +
        '<polygon points="124,114 144,112 143,120 125,122" fill="{C2}"/>' +
        // puffy quilted torso (4 horizontal baffles)
        '<polygon points="44,38 116,38 118,62 42,62" fill="{C3}"/>' +
        '<polygon points="42,56 118,56 118,63 42,63" fill="{C2}"/>' +
        '<polygon points="42,63 118,63 119,86 41,86" fill="{C}"/>' +
        '<polygon points="41,80 119,80 119,87 41,87" fill="{C2}"/>' +
        '<polygon points="41,87 119,87 118,110 42,110" fill="{C3}"/>' +
        '<polygon points="42,104 118,104 118,111 42,111" fill="{C2}"/>' +
        '<polygon points="42,111 118,111 115,134 45,134" fill="{C}"/>' +
        '<polygon points="45,126 115,126 115,135 45,135" fill="{C2}"/>' +
        // center zipper
        '<polygon points="78,38 82,38 82,135 78,135" fill="#FAF6F2" opacity="0.85"/>'
    ),

    // 西装外套：挺括肩线 + 尖驳领 + 衬衫领带 + 袋盖
    thumb_top_blazer: svg(
      '<polygon points="44,32 22,52 18,116 34,118 46,72" fill="{C}"/>' +
        '<polygon points="22,52 44,32 45,56 24,72" fill="{C3}"/>' +
        '<polygon points="116,32 138,52 142,116 126,118 114,72" fill="{C2}"/>' +
        '<polygon points="116,32 136,50 125,70 114,56" fill="{C}"/>' +
        // tailored body
        '<polygon points="44,32 116,32 114,136 82,134 80,126 78,134 46,136" fill="{C}"/>' +
        '<polygon points="44,32 78,36 78,134 46,136" fill="{C3}"/>' +
        // white shirt + tie inside V
        '<polygon points="64,30 96,30 80,76" fill="#FAF7F2"/>' +
        '<polygon points="76,34 84,34 82,42 78,42" fill="#DC5674"/>' +
        '<polygon points="78,42 82,42 84,64 80,72 76,64" fill="#E86A86"/>' +
        // peaked lapels
        '<polygon points="62,28 80,78 60,70 50,40" fill="{C3}"/>' +
        '<polygon points="98,28 110,40 100,70 80,78" fill="{C2}"/>' +
        // buttons & pocket flaps
        '<polygon points="77,86 83,86 83,92 77,92" fill="{C2}"/>' +
        '<polygon points="77,102 83,102 83,108 77,108" fill="{C2}"/>' +
        '<polygon points="52,98 70,98 70,104 52,104" fill="{C2}"/>' +
        '<polygon points="90,98 108,98 108,104 90,104" fill="{C2}"/>'
    ),

    // 长裙：收腰 + 到小腿的A字长裙摆
    thumb_dress_long: svg(
      '<polygon points="56,22 68,22 80,36 92,22 104,22 122,42 110,56 102,48 100,66 60,66 58,48 50,56 38,42" fill="{C}"/>' +
        '<polygon points="56,22 68,22 80,36 76,66 60,66 58,48 50,56 38,42" fill="{C3}"/>' +
        '<polygon points="104,22 122,42 110,56 102,48" fill="{C2}"/>' +
        // waist sash
        '<polygon points="59,64 101,64 103,74 57,74" fill="{C2}"/>' +
        // long calf-length pleated skirt
        '<polygon points="57,74 103,74 128,144 32,144" fill="{C}"/>' +
        '<polygon points="57,74 72,74 56,144 32,144" fill="{C3}"/>' +
        '<polygon points="72,74 88,74 96,144 56,144" fill="{C}"/>' +
        '<polygon points="88,74 103,74 128,144 96,144" fill="{C2}"/>' +
        '<polygon points="78,74 84,74 84,144 74,144" fill="{C3}" opacity="0.45"/>'
    ),

    // ======================== 裤子 (7) + 百褶短裙 (1) ========================
    // 牛仔裤：腰头 + 兜线 + 直筒长裤 + 卷边
    thumb_jeans: svg(
      '<polygon points="50,20 110,20 112,34 48,34" fill="{C2}"/>' +
        '<polygon points="48,34 112,34 114,140 86,140 80,68 74,140 46,140" fill="{C}"/>' +
        // left leg light facet & right leg shadow facet
        '<polygon points="48,34 80,34 74,140 46,140" fill="{C3}"/>' +
        '<polygon points="66,34 80,34 80,68 74,140 62,140" fill="{C}"/>' +
        '<polygon points="94,34 112,34 114,140 98,140" fill="{C2}"/>' +
        // pockets + fly + button
        '<polygon points="50,36 64,36 60,52 48,50" fill="{C2}" opacity="0.55"/>' +
        '<polygon points="110,36 96,36 100,52 112,50" fill="{C2}" opacity="0.55"/>' +
        '<polygon points="78,34 82,34 82,62 78,62" fill="{C2}"/>' +
        '<polygon points="77,24 83,24 83,30 77,30" fill="#F2CF70"/>' +
        // ankle cuffs
        '<polygon points="46,132 74,132 74,142 46,142" fill="{C2}"/>' +
        '<polygon points="86,132 114,132 114,142 86,142" fill="{C2}"/>'
    ),

    // 工装裤：宽松裤腿 + 两侧大立体工装贴袋
    thumb_pants_cargo: svg(
      '<polygon points="48,20 112,20 114,34 46,34" fill="{C2}"/>' +
        '<polygon points="46,34 114,34 118,140 86,140 80,70 74,140 42,140" fill="{C}"/>' +
        '<polygon points="46,34 80,34 74,140 42,140" fill="{C3}"/>' +
        '<polygon points="80,34 114,34 118,140 86,140" fill="{C}"/>' +
        '<polygon points="96,34 114,34 118,140 102,140" fill="{C2}"/>' +
        // protruding left cargo pocket
        '<polygon points="34,64 56,64 56,96 34,96" fill="{C}"/>' +
        '<polygon points="34,64 56,64 56,74 34,74" fill="{C2}"/>' +
        '<polygon points="36,76 54,76 54,94 36,94" fill="{C3}"/>' +
        // protruding right cargo pocket
        '<polygon points="104,64 126,64 126,96 104,96" fill="{C2}"/>' +
        '<polygon points="104,64 126,64 126,74 104,74" fill="{C}"/>' +
        '<polygon points="106,76 124,76 124,94 106,94" fill="{C2}"/>' +
        // hems
        '<polygon points="42,132 74,132 74,142 42,142" fill="{C2}"/>' +
        '<polygon points="86,132 118,132 118,142 86,142" fill="{C2}"/>'
    ),

    // 运动裤：抽绳腰头 + 侧条纹 + 束脚口
    thumb_pants_sweat: svg(
      '<polygon points="50,22 110,22 112,36 48,36" fill="{C2}"/>' +
        '<polygon points="48,36 112,36 116,128 108,140 88,140 80,70 72,140 52,140 44,128" fill="{C}"/>' +
        '<polygon points="48,36 80,36 72,130 44,128" fill="{C3}"/>' +
        '<polygon points="96,36 112,36 116,128 100,130" fill="{C2}"/>' +
        // sporty side stripes
        '<polygon points="47,36 53,36 49,128 44,128" fill="#FAF6F2" opacity="0.75"/>' +
        '<polygon points="107,36 113,36 116,128 111,128" fill="#FAF6F2" opacity="0.75"/>' +
        // waist drawstrings
        '<polygon points="74,32 78,32 76,56 72,56" fill="#FAF6F2"/>' +
        '<polygon points="82,32 86,32 88,56 84,56" fill="#FAF6F2"/>' +
        // elastic jogger ankle cuffs
        '<polygon points="50,128 72,128 70,142 52,142" fill="{C2}"/>' +
        '<polygon points="88,128 110,128 108,142 90,142" fill="{C2}"/>'
    ),

    // 阔腿裤：高腰 + 大阔摆裤腿
    thumb_pants_wide: svg(
      '<polygon points="52,20 108,20 110,34 50,34" fill="{C2}"/>' +
        '<polygon points="50,34 110,34 134,142 86,142 80,68 74,142 26,142" fill="{C}"/>' +
        '<polygon points="50,34 70,34 52,142 26,142" fill="{C3}"/>' +
        '<polygon points="70,34 80,34 80,68 74,142 52,142" fill="{C}"/>' +
        '<polygon points="94,34 110,34 134,142 108,142" fill="{C2}"/>' +
        // front drape pleat lines
        '<polygon points="62,36 66,36 56,142 52,142" fill="{C2}" opacity="0.35"/>' +
        '<polygon points="94,36 98,36 108,142 104,142" fill="{C3}" opacity="0.45"/>'
    ),

    // 短裤：膝上短裤 + 腰头口袋
    thumb_pants_shorts: svg(
      '<polygon points="44,36 116,36 118,50 42,50" fill="{C2}"/>' +
        '<polygon points="42,50 118,50 124,122 86,122 80,86 74,122 36,122" fill="{C}"/>' +
        '<polygon points="42,50 80,50 74,122 36,122" fill="{C3}"/>' +
        '<polygon points="98,50 118,50 124,122 104,122" fill="{C2}"/>' +
        '<polygon points="78,50 82,50 82,82 78,82" fill="{C2}"/>' +
        '<polygon points="77,40 83,40 83,46 77,46" fill="#F4EFE6"/>' +
        '<polygon points="36,114 74,114 74,124 36,124" fill="{C2}"/>' +
        '<polygon points="86,114 124,114 124,124 86,124" fill="{C2}"/>'
    ),

    // 背带裤：双背带 + 胸前兜 + 长裤
    thumb_pants_overalls: svg(
      // shoulder straps
      '<polygon points="56,18 66,18 68,52 58,52" fill="{C2}"/>' +
        '<polygon points="94,18 104,18 102,52 92,52" fill="{C2}"/>' +
        // bib
        '<polygon points="56,46 104,46 108,74 52,74" fill="{C3}"/>' +
        '<polygon points="66,54 94,54 92,70 68,70" fill="{C}"/>' +
        '<polygon points="66,54 94,54 94,59 66,59" fill="{C2}"/>' +
        // metal strap clasps
        '<polygon points="57,44 65,44 65,51 57,51" fill="#F2CC66"/>' +
        '<polygon points="95,44 103,44 103,51 95,51" fill="#F2CC66"/>' +
        // pants body
        '<polygon points="52,74 108,74 114,142 86,142 80,98 74,142 46,142" fill="{C}"/>' +
        '<polygon points="52,74 80,74 74,142 46,142" fill="{C3}"/>' +
        '<polygon points="94,74 108,74 114,142 98,142" fill="{C2}"/>' +
        '<polygon points="46,134 74,134 74,142 46,142" fill="{C2}"/>' +
        '<polygon points="86,134 114,134 114,142 86,142" fill="{C2}"/>'
    ),

    // 西裤：利落直筒 + 裤管中缝折线
    thumb_pants_suit: svg(
      '<polygon points="52,20 108,20 110,33 50,33" fill="{C2}"/>' +
        '<polygon points="50,33 110,33 110,142 86,142 80,68 74,142 50,142" fill="{C}"/>' +
        // crisp pressed center-front crease on each leg
        '<polygon points="50,33 63,33 62,142 50,142" fill="{C3}"/>' +
        '<polygon points="63,33 80,33 80,68 74,142 62,142" fill="{C}"/>' +
        '<polygon points="80,33 97,33 98,142 86,142 80,68" fill="{C3}"/>' +
        '<polygon points="97,33 110,33 110,142 98,142" fill="{C2}"/>' +
        '<polygon points="78,33 82,33 82,60 78,60" fill="{C2}"/>' +
        '<polygon points="75,24 85,24 85,29 75,29" fill="{C3}"/>'
    ),

    // 百褶短裙：腰头 + 多道清晰百褶
    thumb_skirt_pleated: svg(
      '<polygon points="50,34 110,34 112,48 48,48" fill="{C2}"/>' +
        // 6 alternating faceted pleats
        '<polygon points="48,48 59,48 48,126 30,124" fill="{C3}"/>' +
        '<polygon points="59,48 70,48 64,126 48,126" fill="{C2}"/>' +
        '<polygon points="70,48 80,48 80,127 64,126" fill="{C}"/>' +
        '<polygon points="80,48 90,48 96,126 80,127" fill="{C3}"/>' +
        '<polygon points="90,48 101,48 112,126 96,126" fill="{C2}"/>' +
        '<polygon points="101,48 112,48 130,124 112,126" fill="{C}"/>' +
        // crisp hem trim stripe
        '<polygon points="32,115 128,115 129,120 31,120" fill="#FAF6F2" opacity="0.65"/>'
    ),

    // ======================== 鞋 (5) ========================
    // 运动鞋：低帮流线 + 鞋带 + 撞色厚中底
    thumb_sneakers: svg(
      '<polygon points="24,126 138,126 134,132 28,132" fill="#E8D8DC" opacity="0.7"/>' +
        // upper
        '<polygon points="26,64 46,62 66,76 86,66 112,86 136,96 138,110 24,110" fill="{C}"/>' +
        '<polygon points="26,64 46,62 62,86 24,96" fill="{C3}"/>' +
        '<polygon points="86,66 112,86 136,96 100,98 76,84" fill="{C3}"/>' +
        '<polygon points="24,96 62,86 78,110 24,110" fill="{C2}"/>' +
        // tongue & laces
        '<polygon points="62,64 82,58 90,72 72,78" fill="{C2}"/>' +
        '<polygon points="78,72 90,68 92,73 80,77" fill="#FFFFFF"/>' +
        '<polygon points="86,79 98,75 100,80 88,84" fill="#FFFFFF"/>' +
        '<polygon points="94,86 106,82 108,87 96,91" fill="#FFFFFF"/>' +
        // midsole & outsole
        '<polygon points="22,108 140,108 138,120 24,120" fill="#FAF7F2"/>' +
        '<polygon points="24,118 138,118 136,125 26,125" fill="{C2}"/>'
    ),

    // 短靴：短筒侧视 + 鞋带 + 厚防滑鞋跟
    thumb_shoes_boots: svg(
      '<polygon points="30,132 134,132 130,138 34,138" fill="#E8D8DC" opacity="0.7"/>' +
        // pull tab
        '<polygon points="36,24 46,24 48,36 38,36" fill="{C2}"/>' +
        // shaft & vamp
        '<polygon points="36,34 80,34 84,78 118,92 132,104 132,116 32,116" fill="{C}"/>' +
        '<polygon points="36,34 62,34 64,96 34,96" fill="{C3}"/>' +
        '<polygon points="84,78 118,92 132,104 94,106 76,92" fill="{C3}"/>' +
        '<polygon points="32,96 76,92 86,116 32,116" fill="{C2}"/>' +
        // boot laces
        '<polygon points="74,48 88,46 88,52 74,54" fill="#FAF6F2"/>' +
        '<polygon points="76,60 90,58 90,64 76,66" fill="#FAF6F2"/>' +
        '<polygon points="78,72 92,70 92,76 78,78" fill="#FAF6F2"/>' +
        // chunky heel & lug sole
        '<polygon points="30,114 134,114 132,126 84,126 74,122 68,132 30,132" fill="#463E4D"/>' +
        '<polygon points="30,114 134,114 133,120 30,120" fill="#5E5566"/>'
    ),

    // 拖鞋：露脚面一字宽带 + 厚平底鞋床
    thumb_shoes_slides: svg(
      '<polygon points="20,122 142,122 138,128 24,128" fill="#E8D8DC" opacity="0.7"/>' +
        // wide open-toe arch strap
        '<polygon points="62,74 106,74 116,102 56,102" fill="{C}"/>' +
        '<polygon points="62,74 106,74 102,86 60,86" fill="{C3}"/>' +
        '<polygon points="68,88 102,88 106,102 64,102" fill="{C2}"/>' +
        // open footbed & flat sole
        '<polygon points="18,98 142,98 144,110 20,110" fill="{C3}"/>' +
        '<polygon points="20,108 144,108 140,120 24,120" fill="{C2}"/>' +
        '<polygon points="24,116 140,116 138,122 26,122" fill="#3E3844" opacity="0.45"/>'
    ),

    // 雨靴：高筒 + 滚边靴口 + 厚橡胶防滑底
    thumb_shoes_rain: svg(
      '<polygon points="34,136 132,136 128,142 38,142" fill="#E8D8DC" opacity="0.7"/>' +
        // tall boot shaft + toe
        '<polygon points="40,26 86,26 88,88 120,98 130,110 130,120 36,120" fill="{C}"/>' +
        '<polygon points="40,26 62,26 62,102 38,102" fill="{C3}"/>' +
        '<polygon points="88,88 120,98 130,110 92,110 78,96" fill="{C3}"/>' +
        '<polygon points="36,102 78,96 86,120 36,120" fill="{C2}"/>' +
        // top collar rim + side buckle detail
        '<polygon points="38,20 88,20 88,30 38,30" fill="#463E4D"/>' +
        '<polygon points="74,36 86,36 86,44 74,44" fill="#463E4D"/>' +
        // chunky rubber lug sole
        '<polygon points="34,118 132,118 130,134 86,134 78,128 70,136 34,136" fill="#3E3744"/>' +
        '<polygon points="34,118 132,118 131,124 34,124" fill="#564E5E"/>'
    ),

    // 老爹鞋：夸张厚波浪层叠大底 + 多拼块鞋面
    thumb_shoes_dad: svg(
      '<polygon points="18,128 144,128 140,134 22,134" fill="#E8D8DC" opacity="0.7"/>' +
        // multi-panel upper
        '<polygon points="24,56 48,54 64,66 84,54 114,76 138,88 140,100 22,100" fill="{C}"/>' +
        '<polygon points="24,56 48,54 60,82 22,88" fill="{C3}"/>' +
        '<polygon points="84,54 114,76 138,88 102,92 78,76" fill="{C3}"/>' +
        '<polygon points="48,76 82,72 94,96 42,96" fill="#FAF7F2"/>' +
        '<polygon points="56,80 78,78 86,94 50,94" fill="{C2}"/>' +
        // chunky layered wave midsole
        '<polygon points="18,96 144,96 146,112 118,118 82,112 52,118 18,112" fill="#FAF7F2"/>' +
        '<polygon points="18,108 52,114 82,108 118,114 144,108 140,122 114,126 82,120 48,126 22,122" fill="#E4DDD4"/>' +
        '<polygon points="22,120 48,124 82,118 114,124 140,120 138,128 24,128" fill="#463E4D"/>'
    ),

    // ======================== 妆饰 (7) ========================
    // 无妆：干净正面脸 + 右下角小斜杠徽标
    mk_none: svg(
      FACE_BASE +
        '<polygon points="116,112 134,112 144,122 144,140 134,150 116,150 106,140 106,122" fill="#FAF6F2"/>' +
        '<polygon points="118,116 132,116 140,124 140,138 132,146 118,146 110,138 110,124" fill="#F2DCE2"/>' +
        '<polygon points="114,138 134,118 138,122 118,142" fill="#D95368"/>'
    ),

    // 醉霞腮红：两团清晰桃粉低多边形腮红
    mk_blush: svg(
      FACE_BASE +
        // left cheek blush
        '<polygon points="26,96 42,88 58,96 56,114 40,120 26,110" fill="#FF6B93"/>' +
        '<polygon points="32,98 42,93 52,99 50,110 40,114 32,107" fill="#FF4778"/>' +
        '<polygon points="34,96 42,93 46,100 36,102" fill="#FF92B0"/>' +
        // right cheek blush
        '<polygon points="102,96 118,88 134,96 134,110 120,120 104,114" fill="#FF6B93"/>' +
        '<polygon points="108,99 118,93 128,98 128,107 120,114 110,110" fill="#FF4778"/>' +
        '<polygon points="114,96 122,93 124,102 114,100" fill="#FF92B0"/>'
    ),

    // 眼下泪痣：眼下方放大清晰的棱面泪痣
    mk_dots: svg(
      FACE_BASE +
        '<polygon points="103,94 112,89 121,94 119,105 112,109 105,105" fill="#F9C5D4"/>' +
        '<polygon points="112,91 119,98 112,106 105,98" fill="#421F30"/>' +
        '<polygon points="112,91 116,95 112,99 108,95" fill="#6F3C54"/>'
    ),

    // 星点雀斑：鼻梁两侧散落清晰点点雀斑
    mk_freckles: svg(
      FACE_BASE +
        '<polygon points="38,94 44,92 46,98 40,100" fill="#A94656"/>' +
        '<polygon points="48,100 54,98 55,104 49,106" fill="#BE5666"/>' +
        '<polygon points="36,105 42,103 43,109 37,111" fill="#C25C6C"/>' +
        '<polygon points="56,93 61,91 62,96 57,98" fill="#A94656"/>' +
        '<polygon points="66,96 71,94 72,99 67,101" fill="#BE5666"/>' +
        '<polygon points="77,94 83,94 82,99 78,99" fill="#A94656"/>' +
        '<polygon points="89,94 94,96 93,101 88,99" fill="#BE5666"/>' +
        '<polygon points="99,91 104,93 103,98 98,96" fill="#A94656"/>' +
        '<polygon points="106,98 112,100 111,106 105,104" fill="#BE5666"/>' +
        '<polygon points="116,92 122,94 120,100 114,98" fill="#A94656"/>' +
        '<polygon points="118,103 124,105 123,111 117,109" fill="#C25C6C"/>'
    ),

    // 朱砂花钿：额心朱红低多边形花钿
    mk_mark: svg(
      FACE_BASE +
        // center crimson petal
        '<polygon points="80,22 88,34 80,50 72,34" fill="#DC2B38"/>' +
        '<polygon points="80,22 85,32 80,38 75,32" fill="#F55B66"/>' +
        // left side petal
        '<polygon points="62,32 74,36 76,47 64,45" fill="#C92230"/>' +
        '<polygon points="62,32 72,36 69,42 63,40" fill="#EB4B57"/>' +
        // right side petal
        '<polygon points="98,32 96,45 84,47 86,36" fill="#C92230"/>' +
        '<polygon points="98,32 97,40 91,42 88,36" fill="#EB4B57"/>' +
        // lower dot + gold center
        '<polygon points="80,48 84,53 80,58 76,53" fill="#DC2B38"/>' +
        '<polygon points="80,36 84,40 80,44 76,40" fill="#FFD666"/>'
    ),

    // 云纹颊印：脸颊上清晰朱红卷云纹
    mk_cloud: svg(
      FACE_BASE +
        // bold stylized faceted cloud swirl on cheek
        '<polygon points="94,108 104,96 122,94 134,102 132,114 118,118 108,112 114,104 122,104 122,110 118,110 118,108 116,108 114,111 119,113 126,110 126,103 118,100 107,101 101,110 112,116 110,122 95,116" fill="#DC2F42"/>' +
        '<polygon points="104,96 122,94 128,99 107,101" fill="#F46070"/>' +
        '<polygon points="94,108 101,100 104,105 99,112" fill="#F46070"/>'
    ),

    // 桃花颊印：脸颊上清晰五瓣桃花
    mk_flower: svg(
      FACE_BASE +
        // 5 distinct faceted peach-blossom petals around (114, 106)
        '<polygon points="114,88 122,96 114,104 106,96" fill="#FFF4F7"/>' +
        '<polygon points="131,100 126,110 115,106 121,97" fill="#FFE6EE"/>' +
        '<polygon points="124,122 114,118 114,107 125,111" fill="#FFD8E4"/>' +
        '<polygon points="103,122 103,111 114,107 113,118" fill="#FFE6EE"/>' +
        '<polygon points="97,100 107,97 113,106 102,110" fill="#FFF4F7"/>' +
        // inner pink petal accents
        '<polygon points="114,95 118,100 114,105 110,100" fill="#FF7EA2"/>' +
        '<polygon points="124,102 121,108 115,106 118,101" fill="#FF6E96"/>' +
        '<polygon points="120,115 114,113 114,107 121,109" fill="#FF6E96"/>' +
        '<polygon points="107,115 107,109 114,107 113,113" fill="#FF7EA2"/>' +
        '<polygon points="104,102 110,101 113,106 107,108" fill="#FF7EA2"/>' +
        // golden flower core
        '<polygon points="114,101 119,106 114,111 109,106" fill="#FFC847"/>'
    )
  };

  ICONS._defaults = {
    thumb_hoodie: "#3DB8A6",
    thumb_trench: "#C99D6B",
    thumb_top_tee: "#EAE8E4",
    thumb_top_shirt: "#AED7E4",
    thumb_top_sweater: "#E26D9A",
    thumb_top_jacket: "#7C899A",
    thumb_top_puffer: "#49C6BA",
    thumb_top_blazer: "#4C6482",
    thumb_dress_long: "#6B9A9B",
    thumb_jeans: "#4D79B8",
    thumb_pants_cargo: "#567A59",
    thumb_pants_sweat: "#96A0AA",
    thumb_pants_wide: "#CFB79A",
    thumb_pants_shorts: "#7B915C",
    thumb_pants_overalls: "#5887C4",
    thumb_pants_suit: "#5D6878",
    thumb_skirt_pleated: "#3E5577",
    thumb_sneakers: "#EC6C92",
    thumb_shoes_boots: "#B5A4C8",
    thumb_shoes_slides: "#3BA89C",
    thumb_shoes_rain: "#E6B830",
    thumb_shoes_dad: "#5C7CA6"
  };

  window.SHAHE_ITEM_ICONS_R10R = ICONS;
})();
