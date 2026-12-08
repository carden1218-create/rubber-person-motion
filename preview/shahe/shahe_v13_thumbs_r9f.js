/* ==========================================================================
   沙河造人台 v13 r9f — 简化鞋履棱面矢量缩略图（在 shahe_v13_thumbs_r9e.js 之后加载）
   仅覆盖 thumb_shoes_basketball 与 thumb_shoes_dad：
   2–3 个主色块、≤12 个多边形、无描边、viewBox 0 0 160 160，与帆布鞋/拖鞋简洁度一致。
   ========================================================================== */

window.SHAHE_THUMBS = window.SHAHE_THUMBS || {};
Object.assign(window.SHAHE_THUMBS, {
  // 篮球鞋：高帮轮廓 + 3 色块（白鞋身、朱红领口与斜翼、深炭底与鞋头），共 9 个多边形
  thumb_shoes_basketball: '<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">' +
    '<polygon points="24,114 136,114 138,124 22,124" fill="#2B3340"/>' +
    '<polygon points="82,114 136,114 138,124 82,124" fill="#1F2530"/>' +
    '<polygon points="24,100 134,102 136,114 24,114" fill="#F4F6F9"/>' +
    '<polygon points="82,101 134,102 136,114 82,114" fill="#DCE2EA"/>' +
    '<polygon points="26,52 68,48 84,68 120,82 134,94 134,102 24,100" fill="#EDF1F6"/>' +
    '<polygon points="26,52 68,48 64,100 24,100" fill="#DDE4ED"/>' +
    '<polygon points="26,40 68,36 72,52 26,54" fill="#C8473B"/>' +
    '<polygon points="54,96 98,74 110,80 66,100" fill="#C8473B"/>' +
    '<polygon points="110,80 128,86 136,96 136,102 108,102" fill="#2B3340"/>' +
    '</svg>',

  // 老爹鞋：厚底波浪轮廓 + 3 色块（米白鞋身、灰蓝覆片、深炭大底），共 9 个多边形
  thumb_shoes_dad: '<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">' +
    '<polygon points="20,114 138,114 140,124 18,124" fill="#363D47"/>' +
    '<polygon points="82,114 138,114 140,124 82,124" fill="#262B33"/>' +
    '<polygon points="20,96 60,92 92,98 138,94 140,114 20,114" fill="#F4EFE4"/>' +
    '<polygon points="84,97 138,94 140,114 84,114" fill="#E2DAC8"/>' +
    '<polygon points="24,62 66,54 98,72 134,82 138,94 22,96" fill="#EDE6D3"/>' +
    '<polygon points="54,48 72,54 66,68 48,62" fill="#F6F2E8"/>' +
    '<polygon points="22,68 50,62 46,95 20,96" fill="#5C82A6"/>' +
    '<polygon points="68,72 104,80 98,96 62,95" fill="#5C82A6"/>' +
    '<polygon points="82,102 114,98 110,112 78,112" fill="#5C82A6"/>' +
    '</svg>'
});
