(function () {
  'use strict';

  window.SHAHE_ICONS = window.SHAHE_ICONS || {};

  Object.assign(window.SHAHE_ICONS, {
    // 撤销：棱角折返左箭头
    tool_undo:
      '<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="4,13 13,5 13,13" fill="var(--accent, #F28CA6)"/>' +
        '<polygon points="4,13 13,13 13,21" fill="var(--accent-dark, #D94F78)"/>' +
        '<polygon points="13,10 23,10 27,14 23,14 13,14" fill="var(--ink, #2B2A33)" fill-opacity="0.78"/>' +
        '<polygon points="23,14 27,14 27,23 23,27 23,14" fill="var(--ink, #2B2A33)"/>' +
        '<polygon points="15,23 23,23 23,27 13,27" fill="var(--ink, #2B2A33)" fill-opacity="0.86"/>' +
      '</svg>',

    // 重做：棱角折返右箭头
    tool_redo:
      '<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="28,13 19,5 19,13" fill="var(--accent, #F28CA6)"/>' +
        '<polygon points="28,13 19,13 19,21" fill="var(--accent-dark, #D94F78)"/>' +
        '<polygon points="19,10 9,10 5,14 9,14 19,14" fill="var(--ink, #2B2A33)" fill-opacity="0.78"/>' +
        '<polygon points="9,14 5,14 5,23 9,27 9,14" fill="var(--ink, #2B2A33)"/>' +
        '<polygon points="17,23 9,23 9,27 19,27" fill="var(--ink, #2B2A33)" fill-opacity="0.86"/>' +
      '</svg>',

    // 随机：等轴测低多边形骰子
    tool_dice:
      '<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="16,3 28,9.5 16,16 4,9.5" fill="var(--accent, #F28CA6)"/>' +
        '<polygon points="4,9.5 16,16 16,29 4,22.5" fill="var(--ink, #2B2A33)" fill-opacity="0.76"/>' +
        '<polygon points="28,9.5 16,16 16,29 28,22.5" fill="var(--ink, #2B2A33)"/>' +
        '<polygon points="16,7.5 18.2,9.5 16,11.5 13.8,9.5" fill="var(--ink, #2B2A33)"/>' +
        '<polygon points="8.5,14.5 10.2,16.5 8.5,18.2 6.8,16.2" fill="var(--accent, #F28CA6)"/>' +
        '<polygon points="12.2,20.5 13.9,22.5 12.2,24.2 10.5,22.2" fill="var(--accent, #F28CA6)"/>' +
        '<polygon points="22,17.2 23.8,19 22,20.8 20.2,19" fill="var(--accent, #F28CA6)"/>' +
      '</svg>',

    // 保存：倒角切面存档卡
    tool_save:
      '<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="5,5 16,5 16,27 5,27" fill="var(--ink, #2B2A33)" fill-opacity="0.8"/>' +
        '<polygon points="16,5 22.5,5 27,9.5 27,27 16,27" fill="var(--ink, #2B2A33)"/>' +
        '<polygon points="9,5 16,5 16,12.5 9,12.5" fill="var(--accent, #F28CA6)"/>' +
        '<polygon points="16,5 21,5 21,12.5 16,12.5" fill="var(--accent-dark, #D94F78)"/>' +
        '<polygon points="9,17 16,17 16,27 9,27" fill="var(--accent, #F28CA6)"/>' +
        '<polygon points="16,17 23,17 23,27 16,27" fill="var(--accent-dark, #D94F78)"/>' +
      '</svg>',

    // 截图：倒角棱面相机
    tool_camera:
      '<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="11,6 16,6 16,10 9,10" fill="var(--accent, #F28CA6)"/>' +
        '<polygon points="16,6 21,6 23,10 16,10" fill="var(--accent-dark, #D94F78)"/>' +
        '<polygon points="4,10 16,10 16,26 4,26 3,13" fill="var(--ink, #2B2A33)" fill-opacity="0.8"/>' +
        '<polygon points="16,10 28,10 29,13 28,26 16,26" fill="var(--ink, #2B2A33)"/>' +
        '<polygon points="16,12.5 11,15 11,21 16,23.5" fill="var(--accent, #F28CA6)"/>' +
        '<polygon points="16,12.5 21,15 21,21 16,23.5" fill="var(--accent-dark, #D94F78)"/>' +
        '<polygon points="16,15.5 13.5,18 16,20.5 18.5,18" fill="var(--ink, #2B2A33)"/>' +
      '</svg>',

    // 选中对勾：锐角刻面对勾
    ui_check:
      '<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="5,16.5 9,12.5 13.5,17 13.5,24.5" fill="var(--ink, #2B2A33)" fill-opacity="0.84"/>' +
        '<polygon points="13.5,17 24,6.5 27.5,10 13.5,24.5" fill="var(--ink, #2B2A33)"/>' +
      '</svg>',

    // 旋转提示：棱角双折线循环箭头
    ui_rotate:
      '<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="5,15 9,7 19,7 22,10 11,10 8.5,15" fill="var(--accent, #F28CA6)"/>' +
        '<polygon points="21,4 27,10.5 19,12" fill="var(--accent-dark, #D94F78)"/>' +
        '<polygon points="27,17 23,25 13,25 10,22 21,22 23.5,17" fill="var(--ink, #2B2A33)"/>' +
        '<polygon points="11,28 5,21.5 13,20" fill="var(--ink, #2B2A33)" fill-opacity="0.8"/>' +
        '<polygon points="16,13.5 18.5,16 16,18.5 13.5,16" fill="var(--accent-dark, #D94F78)"/>' +
      '</svg>',

    // 无：八边形棱角禁用符号
    ui_none:
      '<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="11,4 21,4 28,11 28,21 24.5,19.5 24.5,12.5 19.5,7.5 12.5,7.5" fill="var(--accent-dark, #D94F78)"/>' +
        '<polygon points="11,4 4,11 4,21 11,28 21,28 19.5,24.5 12.5,24.5 7.5,19.5 7.5,12.5 12.5,7.5" fill="var(--accent, #F28CA6)"/>' +
        '<polygon points="21,28 28,21 24.5,19.5 19.5,24.5" fill="var(--accent-dark, #D94F78)"/>' +
        '<polygon points="9,11.5 11.5,9 23,20.5 20.5,23" fill="var(--ink, #2B2A33)"/>' +
      '</svg>'
  });
})();
