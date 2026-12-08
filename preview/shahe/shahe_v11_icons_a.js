(function () {
  'use strict';

  window.SHAHE_ICONS = window.SHAHE_ICONS || {};

  Object.assign(window.SHAHE_ICONS, {
    // 身体：低多边形刻面小人剪影（呼应沙河小人）
    tab_body:
      '<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="16,2 12,4 11.5,9 16,10.5" fill="var(--accent, #F28CA6)"/>' +
        '<polygon points="16,2 20,4 20.5,9 16,10.5" fill="var(--accent-dark, #D94F78)"/>' +
        '<polygon points="16,11.5 9,13 7,21 10.5,21.5 11.5,16 16,16" fill="var(--ink, #2B2A33)" fill-opacity="0.82"/>' +
        '<polygon points="16,11.5 23,13 25,21 21.5,21.5 20.5,16 16,16" fill="var(--ink, #2B2A33)"/>' +
        '<polygon points="11.5,16 16,16 16,22.5 11.5,22" fill="var(--accent, #F28CA6)"/>' +
        '<polygon points="16,16 20.5,16 20.5,22 16,22.5" fill="var(--accent-dark, #D94F78)"/>' +
        '<polygon points="11.5,22 15.5,22.5 14.8,30 11.2,30" fill="var(--ink, #2B2A33)" fill-opacity="0.78"/>' +
        '<polygon points="16.5,22.5 20.5,22 20.8,30 17.2,30" fill="var(--ink, #2B2A33)"/>' +
      '</svg>',

    // 头发：棱角刻面短发轮廓
    tab_hair:
      '<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="16,3 8,7 5,15 9,15 12,10 16,9" fill="var(--ink, #2B2A33)" fill-opacity="0.78"/>' +
        '<polygon points="16,3 24,7 27,15 23,15 20,10 16,9" fill="var(--ink, #2B2A33)"/>' +
        '<polygon points="5,15 9,15 10,25 6.5,27 4,21" fill="var(--ink, #2B2A33)" fill-opacity="0.86"/>' +
        '<polygon points="27,15 23,15 22,25 25.5,27 28,21" fill="var(--ink, #2B2A33)"/>' +
        '<polygon points="12,10 16,9 14.5,16.5 9.5,15.5" fill="var(--accent, #F28CA6)"/>' +
        '<polygon points="16,9 20,10 22.5,15.5 17.5,16.5" fill="var(--accent-dark, #D94F78)"/>' +
        '<polygon points="16,9 17.5,16.5 14.5,16.5" fill="var(--ink, #2B2A33)" fill-opacity="0.65"/>' +
      '</svg>',

    // 眼睛：棱角刻面双眼（几何切面）
    tab_eyes:
      '<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="2,16 8,9 16,7.5 16,12 10,13 6,16" fill="var(--ink, #2B2A33)" fill-opacity="0.78"/>' +
        '<polygon points="30,16 24,9 16,7.5 16,12 22,13 26,16" fill="var(--ink, #2B2A33)"/>' +
        '<polygon points="2,16 8,23 16,24.5 16,20 10,19 6,16" fill="var(--accent, #F28CA6)"/>' +
        '<polygon points="30,16 24,23 16,24.5 16,20 22,19 26,16" fill="var(--accent-dark, #D94F78)"/>' +
        '<polygon points="16,11.5 11.5,14 11.5,18 16,20.5" fill="var(--ink, #2B2A33)" fill-opacity="0.82"/>' +
        '<polygon points="16,11.5 20.5,14 20.5,18 16,20.5" fill="var(--ink, #2B2A33)"/>' +
        '<polygon points="16,13.5 13.8,16 16,18.5 18.2,16" fill="var(--accent, #F28CA6)"/>' +
      '</svg>',

    // 帽子：低多边形棒球帽（3/4视角）
    tab_hat:
      '<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="15,6 8,10 5,18 13,18 15,12" fill="var(--accent, #F28CA6)"/>' +
        '<polygon points="15,6 22,9 24,18 13,18 15,12" fill="var(--accent-dark, #D94F78)"/>' +
        '<polygon points="13.5,5 16.5,5 17,7.5 13,7.5" fill="var(--ink, #2B2A33)"/>' +
        '<polygon points="5,18 24,18 23,21.5 6,21.5" fill="var(--ink, #2B2A33)" fill-opacity="0.85"/>' +
        '<polygon points="14,18 24,18 30,22.5 21,24.5 13,21.5" fill="var(--ink, #2B2A33)"/>' +
        '<polygon points="13,21.5 21,24.5 29,23.5 20,26 12,23" fill="var(--accent-dark, #D94F78)" fill-opacity="0.7"/>' +
      '</svg>',

    // 眼镜：六边形棱角镜框
    tab_glasses:
      '<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="2,13 6,10 13,10 15,14 13,22 6,22 3,18" fill="var(--ink, #2B2A33)" fill-opacity="0.82"/>' +
        '<polygon points="5,14 7.2,12.2 11.8,12.2 12.8,15 11.4,19.8 7.2,19.8 5.2,17.2" fill="var(--accent, #F28CA6)"/>' +
        '<polygon points="17,14 19,10 26,10 30,13 29,18 26,22 19,22" fill="var(--ink, #2B2A33)"/>' +
        '<polygon points="19.2,15 20.2,12.2 24.8,12.2 27,14 26.8,17.2 24.8,19.8 20.6,19.8" fill="var(--accent-dark, #D94F78)"/>' +
        '<polygon points="13,12.5 19,12.5 18.2,15.5 13.8,15.5" fill="var(--ink, #2B2A33)"/>' +
      '</svg>',

    // 上衣：低多边形帽衫
    tab_top:
      '<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="11,5 16,3.5 16,9.5 10.5,8.5" fill="var(--accent, #F28CA6)"/>' +
        '<polygon points="16,3.5 21,5 21.5,8.5 16,9.5" fill="var(--accent-dark, #D94F78)"/>' +
        '<polygon points="10.5,8.5 4,12 2.5,21 6.5,22 9,15 10,27 16,27.5 16,9.5" fill="var(--ink, #2B2A33)" fill-opacity="0.8"/>' +
        '<polygon points="21.5,8.5 28,12 29.5,21 25.5,22 23,15 22,27 16,27.5 16,9.5" fill="var(--ink, #2B2A33)"/>' +
        '<polygon points="12,19.5 16,19.5 16,25 11,24.5" fill="var(--accent, #F28CA6)"/>' +
        '<polygon points="16,19.5 20,19.5 21,24.5 16,25" fill="var(--accent-dark, #D94F78)"/>' +
      '</svg>',

    // 外套：低多边形风衣（翻领+腰带）
    tab_coat:
      '<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="11,4 16,8 11,14 9,8" fill="var(--accent, #F28CA6)"/>' +
        '<polygon points="21,4 16,8 21,14 23,8" fill="var(--accent-dark, #D94F78)"/>' +
        '<polygon points="10,6 4,10 2.5,20 6,20.5 8.5,14 7.5,28.5 15.5,28.5 15.5,8.5" fill="var(--ink, #2B2A33)" fill-opacity="0.78"/>' +
        '<polygon points="22,6 28,10 29.5,20 26,20.5 23.5,14 24.5,28.5 16.5,28.5 16.5,8.5" fill="var(--ink, #2B2A33)"/>' +
        '<polygon points="9,17 16,17 16,19.8 8.8,19.8" fill="var(--accent, #F28CA6)"/>' +
        '<polygon points="16,17 23,17 23.2,19.8 16,19.8" fill="var(--accent-dark, #D94F78)"/>' +
      '</svg>',

    // 裤子：低多边形剪裁长裤
    tab_pants:
      '<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="8,4 16,4 16,8 7.5,8" fill="var(--accent, #F28CA6)"/>' +
        '<polygon points="16,4 24,4 24.5,8 16,8" fill="var(--accent-dark, #D94F78)"/>' +
        '<polygon points="7.5,8 12,8 11.2,28.5 6.8,28.5" fill="var(--ink, #2B2A33)" fill-opacity="0.72"/>' +
        '<polygon points="12,8 16,8 15.2,16.5 14.2,28.5 11.2,28.5" fill="var(--ink, #2B2A33)" fill-opacity="0.88"/>' +
        '<polygon points="16,8 20,8 20.8,28.5 17.8,28.5 16.8,16.5" fill="var(--ink, #2B2A33)" fill-opacity="0.85"/>' +
        '<polygon points="20,8 24.5,8 25.2,28.5 20.8,28.5" fill="var(--ink, #2B2A33)"/>' +
      '</svg>',

    // 鞋子：低多边形运动鞋侧面
    tab_shoes:
      '<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="5,9 11,9 15,15 12,21 4,21" fill="var(--ink, #2B2A33)" fill-opacity="0.8"/>' +
        '<polygon points="11,9 17,13.5 23,16 28,18.5 28,21 12,21 15,15" fill="var(--ink, #2B2A33)"/>' +
        '<polygon points="12.5,14.5 19,17 17.5,20 11,18.5" fill="var(--accent, #F28CA6)"/>' +
        '<polygon points="3.5,21 16,21 15.5,25 4,25" fill="var(--accent, #F28CA6)"/>' +
        '<polygon points="16,21 29,21 28,25 15.5,25" fill="var(--accent-dark, #D94F78)"/>' +
      '</svg>',

    // 配饰：低多边形切面宝石吊坠
    tab_acc:
      '<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="6,4 9,4 16,11.5 14,13" fill="var(--ink, #2B2A33)" fill-opacity="0.75"/>' +
        '<polygon points="26,4 23,4 16,11.5 18,13" fill="var(--ink, #2B2A33)"/>' +
        '<polygon points="16,10.5 9,17.5 16,19.5" fill="var(--accent, #F28CA6)"/>' +
        '<polygon points="16,10.5 23,17.5 16,19.5" fill="var(--accent-dark, #D94F78)"/>' +
        '<polygon points="9,17.5 16,19.5 16,28.5" fill="var(--ink, #2B2A33)" fill-opacity="0.78"/>' +
        '<polygon points="23,17.5 16,19.5 16,28.5" fill="var(--ink, #2B2A33)"/>' +
      '</svg>',

    // 颜色：三片交叠几何色片扇面
    tab_color:
      '<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="5,10 13,5 17,24 10,27" fill="var(--accent, #F28CA6)"/>' +
        '<polygon points="12,6 21,6 20,25 13,26" fill="var(--accent-dark, #D94F78)"/>' +
        '<polygon points="19,8 28,12 22,27 15,25" fill="var(--ink, #2B2A33)"/>' +
        '<polygon points="14,22 18,22 17,26 13,26" fill="var(--ink, #2B2A33)" fill-opacity="0.65"/>' +
      '</svg>',

    // 彩绘：低多边形斜角画笔与菱形笔触
    tab_paint:
      '<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="24,4 28,8 17,19 15,17" fill="var(--ink, #2B2A33)"/>' +
        '<polygon points="22,6 24,4 15,17 13,15" fill="var(--ink, #2B2A33)" fill-opacity="0.72"/>' +
        '<polygon points="13,15 17,19 14.5,21.5 10.5,17.5" fill="var(--accent-dark, #D94F78)"/>' +
        '<polygon points="10.5,17.5 14.5,21.5 9.5,25.5 4.5,27 6.5,21.5" fill="var(--accent, #F28CA6)"/>' +
        '<polygon points="9.5,25.5 14.5,21.5 12,26.5 4.5,27" fill="var(--accent-dark, #D94F78)"/>' +
      '</svg>'
  });
})();
