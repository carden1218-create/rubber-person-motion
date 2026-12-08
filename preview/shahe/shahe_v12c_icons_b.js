(function () {
  'use strict';

  window.SHAHE_ICONS = window.SHAHE_ICONS || {};

  Object.assign(window.SHAHE_ICONS, {
    // 撤销：路牌风格折角回转左箭头（墨黑折带 + 青绿箭头 + 珊瑚红尾标）
    tool_undo:
      '<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<polygon points="10,22 22,11 22,18 35,18 41,25 41,37 32,37 32,26 22,26 22,33" fill="#26242B" opacity="0.16"/>' +
        // 箭头主干（墨黑刻面）
        '<polygon points="18,17 34,17 40,24 40,36 32,36 32,25 18,25" fill="#26242B"/>' +
        '<polygon points="32,25 40,24 40,36 32,36" fill="#3D3A47"/>' +
        // 左侧青绿刻面箭头
        '<polygon points="7,21 21,9 21,21" fill="#7ED8D2"/>' +
        '<polygon points="7,21 21,21 21,33" fill="#3FB5AE"/>' +
        '<polygon points="17,17 21,17 21,25 17,25" fill="#247D78"/>' +
        // 尾端珊瑚红小切块
        '<polygon points="24,33 30,33 30,37 24,37" fill="#FF6B57"/>' +
      '</svg>',

    // 重做：路牌风格折角前进右箭头（墨黑折带 + 粉色箭头 + 青绿尾标）
    tool_redo:
      '<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<polygon points="38,22 26,11 26,18 13,18 7,25 7,37 16,37 16,26 26,26 26,33" fill="#26242B" opacity="0.16"/>' +
        // 箭头主干
        '<polygon points="30,17 14,17 8,24 8,36 16,36 16,25 30,25" fill="#26242B"/>' +
        '<polygon points="8,24 16,25 16,36 8,36" fill="#3D3A47"/>' +
        // 右侧粉色刻面箭头
        '<polygon points="41,21 27,9 27,21" fill="#F6A4BA"/>' +
        '<polygon points="41,21 27,21 27,33" fill="#E8628A"/>' +
        '<polygon points="27,17 31,17 31,25 27,25" fill="#C8436B"/>' +
        // 尾端青绿小切块
        '<polygon points="18,33 24,33 24,37 18,37" fill="#3FB5AE"/>' +
      '</svg>',

    // 随机：等轴测低多边形刻面方骰（象牙白顶面 + 粉色左面 + 青绿右面）
    tool_dice:
      '<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<polygon points="24,44 9,35 9,18 24,9 39,18 39,35" fill="#26242B" opacity="0.18"/>' +
        // 顶面（象牙白）
        '<polygon points="24,6 40,15 24,24 8,15" fill="#F6F3EE"/>' +
        '<polygon points="24,6 40,15 24,19" fill="#EAE4DC"/>' +
        // 左侧面（粉色）
        '<polygon points="8,15 24,24 24,42 8,33" fill="#F28CA6"/>' +
        '<polygon points="8,24 24,33 24,42 8,33" fill="#E8628A"/>' +
        // 右侧面（青绿）
        '<polygon points="24,24 40,15 40,33 24,42" fill="#3FB5AE"/>' +
        '<polygon points="24,33 40,24 40,33 24,42" fill="#247D78"/>' +
        // 顶面珊瑚红菱形单点
        '<polygon points="24,11 28,14.5 24,18 20,14.5" fill="#FF6B57"/>' +
        // 左面两点（墨黑）
        '<polygon points="12,21 15,22.5 15,25.5 12,24" fill="#26242B"/>' +
        '<polygon points="18,31 21,32.5 21,35.5 18,34" fill="#26242B"/>' +
        // 右面三点（象牙白）
        '<polygon points="34,21 37,19.5 37,22.5 34,24" fill="#F6F3EE"/>' +
        '<polygon points="30.5,27 33.5,25.5 33.5,28.5 30.5,30" fill="#F6F3EE"/>' +
        '<polygon points="27,33 30,31.5 30,34.5 27,36" fill="#F6F3EE"/>' +
      '</svg>',

    // 保存：斜角刻面档案卡/印匣（墨黑外壳 + 青绿顶扣 + 象牙白标签 + 粉红标条）
    tool_save:
      '<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<polygon points="10,10 35,10 42,17 42,42 10,42" fill="#26242B" opacity="0.18"/>' +
        // 墨黑切角外框
        '<polygon points="8,7 33,7 40,14 40,40 8,40" fill="#26242B"/>' +
        '<polygon points="33,7 40,14 40,40 34,40 34,14" fill="#3D3A47"/>' +
        // 顶部青绿金属滑盖
        '<polygon points="14,7 31,7 31,19 14,19" fill="#3FB5AE"/>' +
        '<polygon points="23,7 31,7 31,19 23,19" fill="#7ED8D2"/>' +
        '<polygon points="25,10 28,10 28,16 25,16" fill="#26242B"/>' +
        // 下半部象牙白书写贴纸区
        '<polygon points="13,24 35,24 35,38 13,38" fill="#F6F3EE"/>' +
        '<polygon points="13,24 35,24 35,28 13,28" fill="#E8628A"/>' +
        '<polygon points="16,31 28,31 28,33.5 16,33.5" fill="#26242B"/>' +
        '<polygon points="30,31 33,31 33,34 30,34" fill="#FF6B57"/>' +
      '</svg>',

    // 截图：复古拍立得低多边形相机（象牙白机身 + 墨黑底座 + 粉青彩带 + 八角镜头）
    tool_camera:
      '<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<polygon points="8,16 42,16 44,39 6,39" fill="#26242B" opacity="0.18"/>' +
        // 顶部快门与取景器凸起
        '<polygon points="10,11 17,11 18,16 9,16" fill="#FF6B57"/>' +
        '<polygon points="29,9 38,9 39,16 28,16" fill="#26242B"/>' +
        '<polygon points="31,11 36,11 36,14 31,14" fill="#7ED8D2"/>' +
        // 相机上半机身（象牙白刻面）
        '<polygon points="6,15 42,15 43,29 5,29" fill="#F6F3EE"/>' +
        '<polygon points="24,15 42,15 43,29 24,29" fill="#E6E0D7"/>' +
        // 相机下半出片底座（墨黑）
        '<polygon points="5,29 43,29 41,39 7,39" fill="#26242B"/>' +
        '<polygon points="12,33 36,33 35,36 13,36" fill="#3D3A47"/>' +
        // 拍立得标志性粉/珊瑚/青竖条
        '<polygon points="11,15 14,15 14,29 11,29" fill="#E8628A"/>' +
        '<polygon points="14,15 17,15 17,29 14,29" fill="#FF6B57"/>' +
        '<polygon points="17,15 20,15 20,29 17,29" fill="#3FB5AE"/>' +
        // 中央八角镜头
        '<polygon points="22,17 28,17 32,21 32,27 28,31 22,31 18,27 18,21" fill="#26242B"/>' +
        '<polygon points="23,20 27,20 29,22 29,26 27,28 23,28 21,26 21,22" fill="#3FB5AE"/>' +
        '<polygon points="24,21 27,21 28,23 25,24" fill="#F6F3EE"/>' +
      '</svg>',

    // 选中对勾徽章：珊瑚红刻面菱形贴纸 + 粗壮象牙白折角对勾
    ui_check:
      '<svg viewBox="0 0 36 36" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<polygon points="18,2 34,18 18,34 2,18" fill="#F6F3EE"/>' +
        '<polygon points="18,5 31,18 18,31 5,18" fill="#FF6B57"/>' +
        '<polygon points="18,5 31,18 18,31" fill="#E2523F"/>' +
        '<polygon points="11,18 14,15 16.8,18.2 22.8,11.5 25.8,14.2 16.8,24" fill="#F6F3EE"/>' +
      '</svg>',

    // 拖动旋转图标：青绿与粉色双向折角环箭 + 珊瑚红菱形轴心
    ui_rotate:
      '<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        // 上弧青绿箭头（向右）
        '<polygon points="8,22 14,12 31,12 35,17 39,14 39,23 30,22 32,19 29,16 16,16 12,22" fill="#3FB5AE"/>' +
        '<polygon points="31,12 35,17 39,14 39,23 30,22" fill="#7ED8D2"/>' +
        // 下弧粉色箭头（向左）
        '<polygon points="40,26 34,36 17,36 13,31 9,34 9,25 18,26 16,29 19,32 32,32 36,26" fill="#E8628A"/>' +
        '<polygon points="17,36 13,31 9,34 9,25 18,26" fill="#F6A4BA"/>' +
        // 中央珊瑚红菱形轴心
        '<polygon points="24,19 29,24 24,29 19,24" fill="#FF6B57"/>' +
        '<polygon points="24,19 29,24 24,29" fill="#E2523F"/>' +
      '</svg>',

    // 「无」卡片专用图形：宝丽来空位印记（八角刻面空框 + 回字角标 + 珊瑚粉斜切封条）
    ui_none:
      '<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        // 纸面几何底垫
        '<polygon points="34,18 86,18 102,34 102,86 86,102 34,102 18,86 18,34" fill="#EAE4DB"/>' +
        '<polygon points="38,24 82,24 96,38 96,82 82,96 38,96 24,82 24,38" fill="#F6F3EE"/>' +
        // 中央浅灰刻面空菱形
        '<polygon points="60,34 86,60 60,86 34,60" fill="#E3DDD4"/>' +
        '<polygon points="60,34 86,60 60,86" fill="#D5CEC4"/>' +
        '<polygon points="60,44 76,60 60,76 44,60" fill="#F6F3EE"/>' +
        // 四角克制回字折角（墨黑 + 青绿点缀）
        '<path d="M24,38 L24,24 L38,24 M82,24 L96,24 L96,38 M24,82 L24,96 L38,96 M82,96 L96,96 L96,82" fill="none" stroke="#26242B" stroke-width="3.2" stroke-linecap="square"/>' +
        '<polygon points="60,17 64,21 60,25 56,21" fill="#3FB5AE"/>' +
        '<polygon points="60,95 64,99 60,103 56,99" fill="#3FB5AE"/>' +
        // 斜穿刻面封条（珊瑚红 + 粉色分面）
        '<polygon points="28,84 84,28 92,36 36,92" fill="#E8628A"/>' +
        '<polygon points="28,84 84,28 88,32 32,88" fill="#FF6B57"/>' +
        '<polygon points="84,28 92,36 86,38 82,34" fill="#26242B"/>' +
        '<polygon points="28,84 36,92 38,86 34,82" fill="#26242B"/>' +
      '</svg>'
  });
})();
