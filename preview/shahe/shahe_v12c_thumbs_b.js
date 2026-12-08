(function () {
  'use strict';

  window.SHAHE_THUMBS = window.SHAHE_THUMBS || {};

  Object.assign(window.SHAHE_THUMBS, {
    // 帽子：毛线帽（粉色刻面针织帽冠 + 象牙白翻边 + 珊瑚红几何毛球）
    thumb_hat_beanie:
      '<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<polygon points="30,126 130,126 138,136 22,136" fill="#26242B" opacity="0.16"/>' +
        // 顶部珊瑚红低多边形毛球
        '<polygon points="68,26 80,16 92,26 90,40 70,40" fill="#FF6B57"/>' +
        '<polygon points="68,26 80,16 82,30 70,40" fill="#FF8C7A"/>' +
        '<polygon points="80,16 92,26 90,40 82,30" fill="#DC4D3B"/>' +
        // 帽冠刻面分瓣（粉色明暗针织瓣）
        '<polygon points="34,96 44,54 66,36 80,34 74,96" fill="#F6A4BA"/>' +
        '<polygon points="80,34 94,36 116,54 126,96 74,96" fill="#E8628A"/>' +
        '<polygon points="34,96 44,54 58,48 52,96" fill="#F28CA6"/>' +
        '<polygon points="102,48 116,54 126,96 108,96" fill="#C8436B"/>' +
        // 象牙白厚翻边（带竖向针织棱条）
        '<polygon points="26,92 134,92 132,126 28,126" fill="#F6F3EE"/>' +
        '<polygon points="80,92 134,92 132,126 80,126" fill="#E4DDD4"/>' +
        '<polygon points="44,92 50,92 50,126 44,126" fill="#D5CEC4"/>' +
        '<polygon points="66,92 72,92 72,126 66,126" fill="#D5CEC4"/>' +
        '<polygon points="90,92 96,92 96,126 90,126" fill="#CCC4B8"/>' +
        '<polygon points="112,92 118,92 118,126 112,126" fill="#CCC4B8"/>' +
        // 翻边右下角青绿织标
        '<polygon points="94,102 118,102 118,118 94,118" fill="#3FB5AE"/>' +
        '<polygon points="99,107 113,107 113,113 99,113" fill="#26242B"/>' +
      '</svg>',

    // 帽子：渔夫帽（墨黑平顶帽冠 + 粉色帽带 + 宽大青绿斜檐）
    thumb_hat_bucket:
      '<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<polygon points="18,120 142,120 148,130 12,130" fill="#26242B" opacity="0.16"/>' +
        // 帽檐后侧暗底
        '<polygon points="14,112 36,92 124,92 146,112 124,124 36,124" fill="#1D6662"/>' +
        // 平顶墨黑帽冠
        '<polygon points="44,44 116,44 124,88 36,88" fill="#26242B"/>' +
        '<polygon points="44,44 80,44 76,88 36,88" fill="#3E3B4A"/>' +
        '<polygon points="48,38 112,38 116,44 44,44" fill="#524D62"/>' +
        // 粉色帽围织带 + 珊瑚红侧扣
        '<polygon points="36,78 124,78 126,90 34,90" fill="#E8628A"/>' +
        '<polygon points="36,78 80,78 80,90 34,90" fill="#F28CA6"/>' +
        '<polygon points="102,77 112,77 113,91 103,91" fill="#FF6B57"/>' +
        // 前倾宽大青绿刻面帽檐
        '<polygon points="12,110 34,88 80,94 74,122 24,120" fill="#7ED8D2"/>' +
        '<polygon points="80,94 126,88 148,110 136,120 74,122" fill="#3FB5AE"/>' +
        '<polygon points="44,106 80,109 116,106 112,112 80,115 48,112" fill="#247D78"/>' +
        // 帽冠正面象牙白小菱标
        '<polygon points="75,58 85,58 80,68" fill="#F6F3EE"/>' +
      '</svg>',

    // 眼型：圆眼（一对圆润刻面大眼特写，呼应 v89 经典圆眼）
    thumb_eyes_round:
      '<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        // 粉色刻面脸部特写底带
        '<polygon points="12,44 148,44 142,118 18,118" fill="#F7A7BC"/>' +
        '<polygon points="80,44 148,44 142,118 80,118" fill="#F28CA6"/>' +
        // 左眼：八角象牙白眼白 + 深蓝大圆瞳
        '<polygon points="36,56 54,52 68,62 70,80 62,98 44,102 28,92 26,74" fill="#26242B" opacity="0.14"/>' +
        '<polygon points="36,54 54,50 68,60 70,78 62,96 44,100 28,90 26,72" fill="#F6F3EE"/>' +
        '<polygon points="42,64 56,62 63,72 61,86 50,91 39,85 37,73" fill="#2E4A85"/>' +
        '<polygon points="46,70 55,69 58,76 54,84 46,83 43,76" fill="#26242B"/>' +
        '<polygon points="42,66 49,66 48,73 41,72" fill="#F6F3EE"/>' +
        '<polygon points="53,83 59,81 58,87 52,88" fill="#7ED8D2"/>' +
        // 右眼：八角象牙白眼白 + 深蓝大圆瞳
        '<polygon points="92,62 106,52 124,56 134,74 132,92 116,102 98,98 90,80" fill="#26242B" opacity="0.14"/>' +
        '<polygon points="92,60 106,50 124,54 134,72 132,90 116,100 98,96 90,78" fill="#F6F3EE"/>' +
        '<polygon points="99,72 106,62 120,64 123,73 121,85 110,91 99,86" fill="#2E4A85"/>' +
        '<polygon points="104,76 107,69 116,70 118,76 115,83 107,84" fill="#26242B"/>' +
        '<polygon points="103,66 110,66 109,73 102,72" fill="#F6F3EE"/>' +
        '<polygon points="114,83 120,81 119,87 113,88" fill="#7ED8D2"/>' +
      '</svg>',

    // 眼型：杏眼（一对修长上挑棱角杏眼特写，青绿虹膜 + 珊瑚红眼尾）
    thumb_eyes_almond:
      '<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<polygon points="12,46 148,46 142,116 18,116" fill="#F7A7BC"/>' +
        '<polygon points="80,46 148,46 142,116 80,116" fill="#F28CA6"/>' +
        // 左眼：上挑墨黑眼线 + 杏形眼白 + 青绿虹膜
        '<polygon points="18,64 42,56 68,68 72,78 44,70 22,74" fill="#26242B"/>' +
        '<polygon points="22,72 44,64 68,74 62,90 40,94 24,84" fill="#F6F3EE"/>' +
        '<polygon points="37,68 53,68 58,79 52,91 38,91 33,79" fill="#3FB5AE"/>' +
        '<polygon points="45,68 53,68 58,79 52,91 45,91" fill="#247D78"/>' +
        '<polygon points="42,74 50,74 51,83 45,86 41,82" fill="#26242B"/>' +
        '<polygon points="38,71 44,71 43,76 37,76" fill="#F6F3EE"/>' +
        '<polygon points="17,64 26,61 24,68" fill="#FF6B57"/>' +
        // 右眼：对称上挑杏眼
        '<polygon points="142,64 118,56 92,68 88,78 116,70 138,74" fill="#26242B"/>' +
        '<polygon points="138,72 116,64 92,74 98,90 120,94 136,84" fill="#F6F3EE"/>' +
        '<polygon points="107,68 123,68 127,79 122,91 108,91 102,79" fill="#3FB5AE"/>' +
        '<polygon points="115,68 123,68 127,79 122,91 115,91" fill="#247D78"/>' +
        '<polygon points="110,74 118,74 119,82 115,86 109,83" fill="#26242B"/>' +
        '<polygon points="107,71 113,71 112,76 106,76" fill="#F6F3EE"/>' +
        '<polygon points="143,64 134,61 136,68" fill="#FF6B57"/>' +
      '</svg>',

    // 眼型：困倦（一对半垂眼睑微眯眼特写，慵懒斜切上睑）
    thumb_eyes_sleepy:
      '<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<polygon points="12,46 148,46 142,116 18,116" fill="#F7A7BC"/>' +
        '<polygon points="80,46 148,46 142,116 80,116" fill="#F28CA6"/>' +
        // 左眼：下压厚眼皮 + 半露眼白与低垂瞳孔
        '<polygon points="24,74 70,78 66,94 44,98 26,90" fill="#F6F3EE"/>' +
        '<polygon points="39,76 57,77 56,92 47,95 38,89" fill="#3D3A47"/>' +
        '<polygon points="43,77 53,78 52,88 44,88" fill="#26242B"/>' +
        '<polygon points="22,60 66,64 72,79 20,74" fill="#E8628A"/>' +
        '<polygon points="20,72 72,77 70,83 22,78" fill="#26242B"/>' +
        '<polygon points="41,82 46,82 45,86 41,86" fill="#7ED8D2"/>' +
        // 右眼：对称半垂困倦眼
        '<polygon points="90,78 136,74 134,90 116,98 94,94" fill="#F6F3EE"/>' +
        '<polygon points="103,77 121,76 122,89 113,95 104,92" fill="#3D3A47"/>' +
        '<polygon points="107,78 117,77 116,88 108,88" fill="#26242B"/>' +
        '<polygon points="94,64 138,60 140,74 88,79" fill="#DC5880"/>' +
        '<polygon points="88,77 140,72 138,78 90,83" fill="#26242B"/>' +
        '<polygon points="108,82 113,82 112,86 108,86" fill="#7ED8D2"/>' +
      '</svg>',

    // 眼型：明亮（一对星光璀璨大眼特写，粉青双色虹膜 + 四角星高光）
    thumb_eyes_bright:
      '<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<polygon points="12,44 148,44 142,118 18,118" fill="#F7A7BC"/>' +
        '<polygon points="80,44 148,44 142,118 80,118" fill="#F28CA6"/>' +
        // 左眼
        '<polygon points="22,64 46,50 70,62 66,70 46,60 26,72" fill="#26242B"/>' +
        '<polygon points="26,70 46,58 68,68 66,94 46,102 26,92" fill="#F6F3EE"/>' +
        '<polygon points="34,66 56,64 62,80 54,96 36,94 31,80" fill="#3FB5AE"/>' +
        '<polygon points="34,82 60,82 54,96 36,94" fill="#E8628A"/>' +
        '<polygon points="41,72 52,72 54,82 47,88 40,82" fill="#26242B"/>' +
        '<polygon points="39,65 42,71 48,74 42,77 39,83 36,77 30,74 36,71" fill="#F6F3EE"/>' +
        '<polygon points="52,85 57,85 56,90 51,90" fill="#FF6B57"/>' +
        // 右眼
        '<polygon points="90,62 114,50 138,64 134,72 114,60 94,70" fill="#26242B"/>' +
        '<polygon points="92,68 114,58 134,70 134,92 114,102 94,94" fill="#F6F3EE"/>' +
        '<polygon points="104,64 126,66 129,80 124,94 106,96 98,80" fill="#3FB5AE"/>' +
        '<polygon points="100,82 126,82 124,94 106,96" fill="#E8628A"/>' +
        '<polygon points="108,72 119,72 120,82 113,88 106,82" fill="#26242B"/>' +
        '<polygon points="108,65 111,71 117,74 111,77 108,83 105,77 99,74 105,71" fill="#F6F3EE"/>' +
        '<polygon points="120,85 125,85 124,90 119,90" fill="#FF6B57"/>' +
      '</svg>',

    // 眼镜：圆框眼镜（真，低多边形八角圆框 + 青绿反光镜片 + 珊瑚红鼻梁）
    thumb_glasses:
      '<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<polygon points="20,108 140,108 146,118 14,118" fill="#26242B" opacity="0.14"/>' +
        // 两侧镜腿
        '<polygon points="14,68 28,54 32,62 18,76" fill="#3E3B4A"/>' +
        '<polygon points="146,68 132,54 128,62 142,76" fill="#3E3B4A"/>' +
        // 珊瑚红鼻梁桥
        '<polygon points="68,72 92,72 90,82 70,82" fill="#FF6B57"/>' +
        // 左圆框（八角墨黑粗框 + 青绿浅镜片）
        '<polygon points="32,54 58,54 72,68 72,94 58,108 32,108 18,94 18,68" fill="#26242B"/>' +
        '<polygon points="36,61 54,61 65,72 65,90 54,101 36,101 25,90 25,72" fill="#A4E4DF"/>' +
        '<polygon points="25,90 54,61 65,72 36,101" fill="#F6F3EE" opacity="0.72"/>' +
        '<polygon points="46,84 65,72 65,90 54,101" fill="#3FB5AE" opacity="0.55"/>' +
        // 右圆框
        '<polygon points="102,54 128,54 142,68 142,94 128,108 102,108 88,94 88,68" fill="#26242B"/>' +
        '<polygon points="106,61 124,61 135,72 135,90 124,101 106,101 95,90 95,72" fill="#A4E4DF"/>' +
        '<polygon points="95,90 124,61 135,72 106,101" fill="#F6F3EE" opacity="0.72"/>' +
        '<polygon points="116,84 135,72 135,90 124,101" fill="#3FB5AE" opacity="0.55"/>' +
        // 桩头粉色小铆钉
        '<polygon points="18,70 25,70 25,77 18,77" fill="#F28CA6"/>' +
        '<polygon points="135,70 142,70 142,77 135,77" fill="#F28CA6"/>' +
      '</svg>',

    // 眼镜：方框眼镜（深青绿双色切角方框 + 淡粉清透镜片 + 珊瑚红桩头）
    thumb_glasses_square:
      '<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<polygon points="18,108 142,108 148,118 12,118" fill="#26242B" opacity="0.14"/>' +
        // 鼻梁与镜框横梁
        '<polygon points="66,64 94,64 94,76 66,76" fill="#26242B"/>' +
        // 左方框（深青绿 + 亮青绿上眉）
        '<polygon points="14,56 72,56 70,104 20,104" fill="#247D78"/>' +
        '<polygon points="14,56 72,56 71,67 16,67" fill="#3FB5AE"/>' +
        '<polygon points="22,65 64,65 62,96 26,96" fill="#F6DFE6"/>' +
        '<polygon points="26,96 48,65 60,65 38,96" fill="#F6F3EE" opacity="0.8"/>' +
        // 右方框
        '<polygon points="88,56 146,56 140,104 90,104" fill="#247D78"/>' +
        '<polygon points="88,56 146,56 144,67 89,67" fill="#3FB5AE"/>' +
        '<polygon points="96,65 138,65 134,96 98,96" fill="#F6DFE6"/>' +
        '<polygon points="98,96 120,65 132,65 110,96" fill="#F6F3EE" opacity="0.8"/>' +
        // 外角珊瑚红铆钉
        '<polygon points="16,60 24,60 24,66 16,66" fill="#FF6B57"/>' +
        '<polygon points="136,60 144,60 144,66 136,66" fill="#FF6B57"/>' +
      '</svg>'
  });
})();
