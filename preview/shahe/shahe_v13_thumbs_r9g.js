/* ==========================================================================
   沙河造人台 v13 r9g — 拖鞋棱面缩略图重画（在 shahe_v13_thumbs_r9f.js 之后加载）
   仅覆盖 thumb_shoes_slides：侧前 3/4 露脚趾拖鞋，平厚底+宽鞋带+前后留空露脚背，9 个多边形、无描边。
   ========================================================================== */

window.SHAHE_THUMBS = window.SHAHE_THUMBS || {};
Object.assign(window.SHAHE_THUMBS, {
  // 拖鞋：青绿平厚底 + 浅色露脚床与露脚背 + 宽鞋带（2 档青绿+朱红点缀），共 9 个多边形
  thumb_shoes_slides: '<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">' +
    '<polygon points="18,104 138,102 144,114 138,122 20,122 14,112" fill="#2A6B69"/>' +
    '<polygon points="82,103 138,102 144,114 138,122 82,122" fill="#1E5250"/>' +
    '<polygon points="22,94 132,92 140,102 18,104" fill="#D9F0EE"/>' +
    '<polygon points="26,86 56,82 54,96 24,96" fill="#F2D8CA"/>' +
    '<polygon points="104,88 128,90 134,98 102,98" fill="#F2D8CA"/>' +
    '<polygon points="56,74 96,74 102,98 52,98" fill="#2E7D7A"/>' +
    '<polygon points="50,64 100,62 110,98 46,100" fill="#4BB4B0"/>' +
    '<polygon points="50,64 82,63 86,99 46,100" fill="#63CCC8"/>' +
    '<polygon points="86,74 94,74 97,82 89,82" fill="#E5556D"/>' +
    '</svg>'
});
