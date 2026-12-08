(function () {
  'use strict';

  window.SHAHE_THUMBS = window.SHAHE_THUMBS || {};

  Object.assign(window.SHAHE_THUMBS, {
    // 彩绘-条纹：粉色刻面脸颊上的青绿与白色几何斜条纹
    thumb_paint_stripes:
      '<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="34,132 80,126 126,132 114,138 46,138" fill="#E4DAD8"/>' +
        '<polygon points="36,30 80,22 80,128 32,118 22,74" fill="#F59AB2"/>' +
        '<polygon points="80,22 124,30 138,74 128,118 80,128" fill="#E36D8E"/>' +
        '<polygon points="36,30 80,22 68,66 22,74" fill="#F9B3C5"/>' +
        '<polygon points="44,64 114,44 118,56 48,76" fill="#4FA8A5"/>' +
        '<polygon points="44,64 80,54 80,66 48,76" fill="#7BC4C1"/>' +
        '<polygon points="42,84 116,64 120,76 46,96" fill="#FFFFFF"/>' +
        '<polygon points="80,74 116,64 120,76 80,87" fill="#EDE6E4"/>' +
        '<polygon points="48,104 112,86 116,98 52,116" fill="#357F7D"/>' +
        '<polygon points="48,104 80,95 80,107 52,116" fill="#4FA8A5"/>' +
      '</svg>',

    // 彩绘-星星：粉色刻面脸颊上的几何四角星彩绘
    thumb_paint_stars:
      '<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="34,132 80,126 126,132 114,138 46,138" fill="#E4DAD8"/>' +
        '<polygon points="36,30 80,22 80,128 32,118 22,74" fill="#F59AB2"/>' +
        '<polygon points="80,22 124,30 138,74 128,118 80,128" fill="#E36D8E"/>' +
        '<polygon points="36,30 80,22 68,66 22,74" fill="#F9B3C5"/>' +
        '<polygon points="74,42 82,64 104,72 82,80 74,102 66,80 44,72 66,64" fill="#4FA8A5"/>' +
        '<polygon points="74,42 74,72 44,72 66,64" fill="#7BC4C1"/>' +
        '<polygon points="108,42 112,54 124,58 112,62 108,74 104,62 92,58 104,54" fill="#FFFFFF"/>' +
        '<polygon points="102,86 107,98 119,103 107,108 102,120 97,108 85,103 97,98" fill="#FFD3B8"/>' +
        '<polygon points="48,92 52,100 60,104 52,108 48,116 44,108 36,104 44,100" fill="#FFFFFF"/>' +
      '</svg>',

    // 彩绘-腮红：粉色刻面脸颊上的珊瑚红菱形腮红与雀斑
    thumb_paint_blush:
      '<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="34,132 80,126 126,132 114,138 46,138" fill="#E4DAD8"/>' +
        '<polygon points="36,30 80,22 80,128 32,118 22,74" fill="#FBD0DC"/>' +
        '<polygon points="80,22 124,30 138,74 128,118 80,128" fill="#F29CB4"/>' +
        '<polygon points="36,30 80,22 68,66 22,74" fill="#FDE0E8"/>' +
        '<polygon points="40,76 80,58 80,104 44,98" fill="#EB6284"/>' +
        '<polygon points="80,58 120,76 116,98 80,104" fill="#D94F78"/>' +
        '<polygon points="56,74 80,66 80,92 58,88" fill="#F28CA6"/>' +
        '<polygon points="62,76 66,80 62,84 58,80" fill="#FFD3B8"/>' +
        '<polygon points="80,72 84,76 80,80 76,76" fill="#FFD3B8"/>' +
        '<polygon points="98,78 102,82 98,86 94,82" fill="#FFD3B8"/>' +
        '<polygon points="72,88 75,91 72,94 69,91" fill="#FFFFFF"/>' +
      '</svg>',

    // 身体-标准：粉色刻面沙河小人标准体型半身轮廓
    thumb_body_std:
      '<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="80,18 62,28 58,58 64,74 80,76" fill="#F59AB2"/>' +
        '<polygon points="80,18 98,28 102,58 96,74 80,76" fill="#E06285"/>' +
        '<polygon points="65,42 74,42 77,47 77,55 74,60 65,60 62,55 62,47" fill="#FFFFFF"/>' +
        '<polygon points="86,42 95,42 98,47 98,55 95,60 86,60 83,55 83,47" fill="#F7F3F1"/>' +
        '<polygon points="68,47 72,47 74,50 74,54 72,57 68,57 66,54 66,50" fill="#38568E"/>' +
        '<polygon points="88,47 92,47 94,50 94,54 92,57 88,57 86,54 86,50" fill="#2B4473"/>' +
        '<polygon points="64,74 80,76 80,146 52,146 48,96" fill="#F28CA6"/>' +
        '<polygon points="80,76 96,74 112,96 108,146 80,146" fill="#D94F78"/>' +
        '<polygon points="64,74 36,88 26,144 42,146 48,96" fill="#F7A8BC"/>' +
        '<polygon points="96,74 124,88 134,144 118,146 112,96" fill="#C44167"/>' +
      '</svg>',

    // 身体-偏瘦：粉色刻面沙河小人纤细体型半身轮廓
    thumb_body_slim:
      '<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="80,14 65,24 62,54 67,70 80,72" fill="#F59AB2"/>' +
        '<polygon points="80,14 95,24 98,54 93,70 80,72" fill="#E06285"/>' +
        '<polygon points="67,38 75,38 78,43 78,51 75,56 67,56 64,51 64,43" fill="#FFFFFF"/>' +
        '<polygon points="85,38 93,38 96,43 96,51 93,56 85,56 82,51 82,43" fill="#F7F3F1"/>' +
        '<polygon points="69,43 73,43 75,46 75,50 73,53 69,53 67,50 67,46" fill="#38568E"/>' +
        '<polygon points="87,43 91,43 93,46 93,50 91,53 87,53 85,50 85,46" fill="#2B4473"/>' +
        '<polygon points="67,70 80,72 80,146 59,146 56,94" fill="#F28CA6"/>' +
        '<polygon points="80,72 93,70 104,94 101,146 80,146" fill="#D94F78"/>' +
        '<polygon points="67,70 46,84 40,144 52,146 56,94" fill="#F7A8BC"/>' +
        '<polygon points="93,70 114,84 120,144 108,146 104,94" fill="#C44167"/>' +
      '</svg>',

    // 身体-壮实：粉色刻面沙河小人宽肩壮实体型半身轮廓
    thumb_body_strong:
      '<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="80,22 61,30 57,58 63,74 80,76" fill="#F59AB2"/>' +
        '<polygon points="80,22 99,30 103,58 97,74 80,76" fill="#E06285"/>' +
        '<polygon points="64,44 73,44 76,49 76,56 73,61 64,61 61,56 61,49" fill="#FFFFFF"/>' +
        '<polygon points="87,44 96,44 99,49 99,56 96,61 87,61 84,56 84,49" fill="#F7F3F1"/>' +
        '<polygon points="67,49 71,49 73,52 73,55 71,58 67,58 65,55 65,52" fill="#38568E"/>' +
        '<polygon points="89,49 93,49 95,52 95,55 93,58 89,58 87,55 87,52" fill="#2B4473"/>' +
        '<polygon points="63,74 80,76 80,146 42,146 38,94" fill="#F28CA6"/>' +
        '<polygon points="80,76 97,74 122,94 118,146 80,146" fill="#D94F78"/>' +
        '<polygon points="63,74 22,86 12,144 34,146 38,94" fill="#F7A8BC"/>' +
        '<polygon points="97,74 138,86 148,144 126,146 122,94" fill="#C44167"/>' +
      '</svg>'
  });
})();
