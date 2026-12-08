(function () {
  'use strict';

  window.SHAHE_THUMBS = window.SHAHE_THUMBS || {};

  Object.assign(window.SHAHE_THUMBS, {
    // 长发：利落垂坠低多边形长发
    thumb_hair_long:
      '<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="34,142 80,136 126,142 114,148 46,148" fill="#E4DAD8"/>' +
        '<polygon points="80,18 46,32 32,68 54,66 64,44 80,40" fill="#635668"/>' +
        '<polygon points="80,18 114,32 128,68 106,66 96,44 80,40" fill="#3F3545"/>' +
        '<polygon points="32,68 54,66 50,140 28,136 24,98" fill="#524658"/>' +
        '<polygon points="128,68 106,66 110,140 132,136 136,98" fill="#2D2533"/>' +
        '<polygon points="50,104 54,66 62,102 58,138 50,140" fill="#3F3545"/>' +
        '<polygon points="110,104 106,66 98,102 102,138 110,140" fill="#221C27"/>' +
        '<polygon points="54,66 64,44 80,40 72,70 54,66" fill="#78697E"/>' +
        '<polygon points="80,40 96,44 106,66 88,70 72,70" fill="#4D4153"/>' +
        '<polygon points="58,68 80,64 102,68 96,104 80,112 64,104" fill="#F7EAE8"/>' +
        '<polygon points="80,18 60,26 68,38 80,34" fill="#84758A"/>' +
      '</svg>',

    // 卷发：几何蓬松切面卷发
    thumb_hair_curly:
      '<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="34,136 80,130 126,136 114,142 46,142" fill="#E4DAD8"/>' +
        '<polygon points="56,22 80,16 78,44 46,42" fill="#A86E7D"/>' +
        '<polygon points="80,16 108,24 114,44 78,44" fill="#7D4A58"/>' +
        '<polygon points="46,42 22,56 32,84 54,74" fill="#965D6C"/>' +
        '<polygon points="32,84 18,106 38,128 58,112 54,74" fill="#7D4A58"/>' +
        '<polygon points="114,44 138,56 128,84 106,74" fill="#683B48"/>' +
        '<polygon points="128,84 142,106 122,128 102,112 106,74" fill="#4E2A35"/>' +
        '<polygon points="54,74 58,112 46,132 38,128" fill="#683B48"/>' +
        '<polygon points="106,74 102,112 114,132 122,128" fill="#3E1F29"/>' +
        '<polygon points="54,44 80,42 106,44 102,64 80,58 58,64" fill="#8C5463"/>' +
        '<polygon points="58,64 80,58 102,64 98,102 80,110 62,102" fill="#F7EAE8"/>' +
      '</svg>',

    // 马尾：高束棱角马尾与粉色发圈
    thumb_hair_ponytail:
      '<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="38,138 82,132 126,138 114,144 48,144" fill="#E4DAD8"/>' +
        '<polygon points="104,34 134,42 144,82 122,86 108,58" fill="#495773"/>' +
        '<polygon points="122,86 144,82 138,124 116,132 112,104" fill="#303B52"/>' +
        '<polygon points="108,58 122,86 112,104 102,78" fill="#232B3D"/>' +
        '<polygon points="94,30 110,26 114,44 98,48" fill="#F28CA6"/>' +
        '<polygon points="98,48 114,44 110,54 96,54" fill="#D94F78"/>' +
        '<polygon points="68,26 36,42 26,78 46,80 56,54 72,48" fill="#546382"/>' +
        '<polygon points="68,26 100,36 104,76 88,78 86,52 72,48" fill="#3A4660"/>' +
        '<polygon points="26,78 46,80 48,112 34,116 24,96" fill="#3A4660"/>' +
        '<polygon points="46,78 72,62 92,76 88,112 68,120 48,112" fill="#F7EAE8"/>' +
        '<polygon points="50,38 72,30 76,42 54,48" fill="#69799A"/>' +
      '</svg>',

    // 圆眼：呼应沙河小人 v89 经典双眼（粉色刻面脸颊底+白八边形+深蓝瞳孔）
    thumb_eyes_round:
      '<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="18,46 80,36 80,124 18,114 10,80" fill="#F498B0"/>' +
        '<polygon points="80,36 142,46 150,80 142,114 80,124" fill="#E36D8E"/>' +
        '<polygon points="36,56 58,56 70,68 70,92 58,104 36,104 24,92 24,68" fill="#FFFFFF"/>' +
        '<polygon points="102,56 124,56 136,68 136,92 124,104 102,104 90,92 90,68" fill="#F7F3F1"/>' +
        '<polygon points="42,67 52,67 59,74 59,86 52,93 42,93 35,86 35,74" fill="#38568E"/>' +
        '<polygon points="47,67 52,67 59,74 59,86 52,93 47,93" fill="#2A4270"/>' +
        '<polygon points="108,67 118,67 125,74 125,86 118,93 108,93 101,86 101,74" fill="#38568E"/>' +
        '<polygon points="113,67 118,67 125,74 125,86 118,93 113,93" fill="#2A4270"/>' +
      '</svg>',

    // 杏眼：利落菱角斜切双眼
    thumb_eyes_almond:
      '<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="18,46 80,36 80,124 18,114 10,80" fill="#F498B0"/>' +
        '<polygon points="80,36 142,46 150,80 142,114 80,124" fill="#E36D8E"/>' +
        '<polygon points="18,78 38,60 66,64 74,80 60,96 34,94" fill="#FFFFFF"/>' +
        '<polygon points="142,78 122,60 94,64 86,80 100,96 126,94" fill="#F7F3F1"/>' +
        '<polygon points="14,76 38,54 68,60 74,68 64,66 38,62 20,78" fill="#2B2A33"/>' +
        '<polygon points="146,76 122,54 92,60 86,68 96,66 122,62 140,78" fill="#2B2A33"/>' +
        '<polygon points="40,66 56,66 62,78 54,90 40,90 34,78" fill="#38568E"/>' +
        '<polygon points="48,66 56,66 62,78 54,90 48,90" fill="#253B66"/>' +
        '<polygon points="104,66 120,66 126,78 118,90 104,90 98,78" fill="#38568E"/>' +
        '<polygon points="112,66 120,66 126,78 118,90 112,90" fill="#253B66"/>' +
      '</svg>',

    // 困倦：半睁上眼睑刻面双眼
    thumb_eyes_sleepy:
      '<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="18,46 80,36 80,124 18,114 10,80" fill="#F498B0"/>' +
        '<polygon points="80,36 142,46 150,80 142,114 80,124" fill="#E36D8E"/>' +
        '<polygon points="24,78 70,78 64,98 32,98" fill="#FFFFFF"/>' +
        '<polygon points="90,78 136,78 128,98 96,98" fill="#F7F3F1"/>' +
        '<polygon points="36,78 58,78 56,92 38,92" fill="#38568E"/>' +
        '<polygon points="102,78 124,78 122,92 104,92" fill="#2A4270"/>' +
        '<polygon points="22,60 72,62 72,80 22,80" fill="#DC6285"/>' +
        '<polygon points="88,62 138,60 138,80 88,80" fill="#C74B70"/>' +
        '<polygon points="22,76 72,76 72,82 22,82" fill="#2B2A33"/>' +
        '<polygon points="88,76 138,76 138,82 88,82" fill="#2B2A33"/>' +
      '</svg>',

    // 明亮：大瞳孔几何星芒双眼
    thumb_eyes_bright:
      '<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="18,46 80,36 80,124 18,114 10,80" fill="#F498B0"/>' +
        '<polygon points="80,36 142,46 150,80 142,114 80,124" fill="#E36D8E"/>' +
        '<polygon points="32,52 62,52 74,66 74,94 62,108 32,108 20,94 20,66" fill="#FFFFFF"/>' +
        '<polygon points="98,52 128,52 140,66 140,94 128,108 98,108 86,94 86,66" fill="#F7F3F1"/>' +
        '<polygon points="38,60 56,60 65,70 65,90 56,100 38,100 29,90 29,70" fill="#38568E"/>' +
        '<polygon points="38,80 56,80 62,92 56,100 38,100 32,92" fill="#4FA8A5"/>' +
        '<polygon points="104,60 122,60 131,70 131,90 122,100 104,100 95,90 95,70" fill="#2D4778"/>' +
        '<polygon points="104,80 122,80 128,92 122,100 104,100 98,92" fill="#3D8E8B"/>' +
        '<polygon points="41,66 47,72 41,78 35,72" fill="#FFFFFF"/>' +
        '<polygon points="107,66 113,72 107,78 101,72" fill="#FFFFFF"/>' +
      '</svg>'
  });
})();
