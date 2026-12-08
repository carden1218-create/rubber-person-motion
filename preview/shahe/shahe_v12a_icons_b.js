window.SHAHE_ICONS = window.SHAHE_ICONS || {};
Object.assign(window.SHAHE_ICONS, {
  // 撤销：折角刻面回旋箭 + 粉刃尖 + 青绿支点
  tool_undo: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" fill="none">' +
    '<polygon points="6,16.5 16.5,8.5 16.5,14.5 11.5,16.5 16.5,18.5 16.5,24.5" fill="#26242B"/>' +
    '<polygon points="6,16.5 16.5,8.5 16.5,14.5 11.5,16.5" fill="#E8628A"/>' +
    '<polygon points="15.5,14 27.5,14 33,19.5 33,27 27.5,31.5 18,31.5 18,26.5 25.5,26.5 28,24.2 28,21.2 25.5,19 15.5,19" fill="#4A4654"/>' +
    '<polygon points="27.5,14 33,19.5 33,27 27.5,31.5 25.5,26.5 28,24.2 28,21.2 25.5,19" fill="#26242B"/>' +
    '<polygon points="12.5,26.5 15.5,29 12.5,31.5 9.5,29" fill="#3FB5AE"/>' +
    '<path d="M16.5 14H27.5L33 19.5" stroke="#26242B" stroke-width="1"/>' +
    '</svg>',

  // 重做：镜像折角刻面箭 + 青绿刃尖 + 粉印支点
  tool_redo: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" fill="none">' +
    '<polygon points="34,16.5 23.5,8.5 23.5,14.5 28.5,16.5 23.5,18.5 23.5,24.5" fill="#26242B"/>' +
    '<polygon points="34,16.5 23.5,8.5 23.5,14.5 28.5,16.5" fill="#3FB5AE"/>' +
    '<polygon points="24.5,14 12.5,14 7,19.5 7,27 12.5,31.5 22,31.5 22,26.5 14.5,26.5 12,24.2 12,21.2 14.5,19 24.5,19" fill="#4A4654"/>' +
    '<polygon points="12.5,14 7,19.5 7,27 12.5,31.5 14.5,26.5 12,24.2 12,21.2 14.5,19" fill="#26242B"/>' +
    '<polygon points="27.5,26.5 30.5,29 27.5,31.5 24.5,29" fill="#E8628A"/>' +
    '<path d="M23.5 14H12.5L7 19.5" stroke="#26242B" stroke-width="1"/>' +
    '</svg>',

  // 随机：等轴低多边形刻面骰（宣纸顶 + 青绿左面 + 墨黑右面）
  tool_dice: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" fill="none">' +
    '<polygon points="20,6 33,13 20,20 7,13" fill="#F6F4F2"/>' +
    '<polygon points="7,13 20,20 20,34 7,27" fill="#3FB5AE"/>' +
    '<polygon points="20,20 33,13 33,27 20,34" fill="#26242B"/>' +
    '<polygon points="7,13 13.5,16.5 13.5,30.5 7,27" fill="#2E8F8A"/>' +
    '<polygon points="20,10.2 23.2,12.8 20,15.4 16.8,12.8" fill="#E8628A"/>' +
    '<polygon points="11.2,18.2 13,19.8 11.2,21.4 9.4,19.8" fill="#FFFFFF"/>' +
    '<polygon points="15.8,25 17.6,26.6 15.8,28.2 14,26.6" fill="#FFFFFF"/>' +
    '<polygon points="24,20.5 25.6,22 24,23.5 22.4,22" fill="#F28CA6"/>' +
    '<polygon points="26.8,23.2 28.4,24.7 26.8,26.2 25.2,24.7" fill="#F6F4F2"/>' +
    '<polygon points="29.6,25.8 31.2,27.3 29.6,28.8 28,27.3" fill="#F28CA6"/>' +
    '<polygon points="20,6 33,13 33,27 20,34 7,27 7,13" stroke="#26242B" stroke-width="1.15"/>' +
    '<polygon points="34,5 35,7 37,8 35,9 34,11 33,9 31,8 33,7" fill="#E8628A"/>' +
    '</svg>',

  // 保存：刻面藏卷印匣（切角墨匣 + 青绿签条 + 粉色封印）
  tool_save: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" fill="none">' +
    '<polygon points="8,7 27.5,7 33,12.5 33,33 8,33" fill="#26242B"/>' +
    '<polygon points="8,7 20,7 20,33 8,33" fill="#4A4654"/>' +
    '<polygon points="12.5,7 25.5,7 25.5,16 12.5,16" fill="#F6F4F2"/>' +
    '<polygon points="20.5,8.5 23.8,8.5 23.8,14.5 20.5,14.5" fill="#3FB5AE"/>' +
    '<polygon points="12,21 28,21 28,33 12,33" fill="#EAE7EE"/>' +
    '<polygon points="20,22.2 24.5,24.8 24.5,29.4 20,32 15.5,29.4 15.5,24.8" fill="#E8628A"/>' +
    '<polygon points="20,22.2 24.5,24.8 20,27.2 15.5,24.8" fill="#F28CA6"/>' +
    '<polygon points="20,25.2 21.8,27.1 20,29 18.2,27.1" fill="#FFFFFF"/>' +
    '<path d="M8 7H27.5L33 12.5V33H8V7Z" stroke="#26242B" stroke-width="1.1"/>' +
    '</svg>',

  // 截图：刻面棱角相机 + 青绿晶镜 + 粉快门
  tool_camera: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" fill="none">' +
    '<polygon points="14,9 26,9 28.5,13.5 11.5,13.5" fill="#26242B"/>' +
    '<polygon points="8.5,11 12.5,11 12.5,13.5 8.5,13.5" fill="#E8628A"/>' +
    '<polygon points="6,13.5 34,13.5 35.5,16 35.5,31 33.5,33 6.5,33 4.5,31 4.5,16" fill="#26242B"/>' +
    '<polygon points="6,13.5 20,13.5 20,33 6.5,33 4.5,31 4.5,16" fill="#4A4654"/>' +
    '<polygon points="20,15.8 26.5,18.2 28.5,23.5 25.8,29.2 20,31 14.2,29.2 11.5,23.5 13.5,18.2" fill="#F6F4F2"/>' +
    '<polygon points="20,17.8 24.8,19.8 26.2,23.5 24.2,27.6 20,29 15.8,27.6 13.8,23.5 15.2,19.8" fill="#3FB5AE"/>' +
    '<polygon points="20,17.8 24.8,19.8 26.2,23.5 24.2,27.6 20,29" fill="#2E8F8A"/>' +
    '<polygon points="20,20.8 22.6,23.5 20,26.2 17.4,23.5" fill="#26242B"/>' +
    '<polygon points="17.8,20.2 19.6,21.2 17.8,22.4 16.4,21.2" fill="#F28CA6"/>' +
    '<polygon points="29.5,16.5 32.5,16.5 32.5,18.8 29.5,18.8" fill="#9ADBD6"/>' +
    '</svg>',

  // 选中徽章：八角粉印章 + 锐角白勾
  ui_check: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none">' +
    '<polygon points="10,2 22,2 30,10 30,22 22,30 10,30 2,22 2,10" fill="#E8628A"/>' +
    '<polygon points="10,2 22,2 30,10 16,16 2,10" fill="#F28CA6"/>' +
    '<polygon points="8,16.2 11.2,13.4 14.4,17.6 21.8,9.8 24.6,12.4 14.2,23.2" fill="#FFFFFF"/>' +
    '</svg>',

  // 拖动旋转提示图标：墨粉与青绿双轨旋转箭
  ui_rotate: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36" fill="none">' +
    '<polygon points="6,14 13,8 25,8 30,13 27.5,15.2 23.5,11.2 14.2,11.2 9.2,15.6" fill="#26242B"/>' +
    '<polygon points="31.5,15.5 25,15.2 29.5,9.5" fill="#E8628A"/>' +
    '<polygon points="30,22 23,28 11,28 6,23 8.5,20.8 12.5,24.8 21.8,24.8 26.8,20.4" fill="#3FB5AE"/>' +
    '<polygon points="4.5,20.5 11,20.8 6.5,26.5" fill="#2E8F8A"/>' +
    '<polygon points="18,14.5 21.5,18 18,21.5 14.5,18" fill="#26242B"/>' +
    '<polygon points="18,16.2 19.8,18 18,19.8 16.2,18" fill="#F28CA6"/>' +
    '</svg>',

  // 「无」卡片专用缩略图：淡墨留白印 + 回纹角 + 粉青斜断刻面
  ui_none: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160" fill="none">' +
    '<polygon points="24,118 46,104 68,112 54,126 28,126" fill="#EAE7EE"/>' +
    '<polygon points="98,42 122,34 138,48 118,56" fill="#E4EFEF"/>' +
    '<rect x="30" y="30" width="100" height="100" stroke="#CFCAD6" stroke-width="1.4"/>' +
    '<path d="M24 42V24H42M136 42V24H118M24 118V136H42M136 118V136H118" stroke="#3FB5AE" stroke-width="2.2"/>' +
    '<polygon points="80,44 105,54 116,80 105,106 80,116 55,106 44,80 55,54" fill="#F6F4F2" stroke="#4A4654" stroke-width="2.4"/>' +
    '<polygon points="80,54 98,62 106,80 98,98 80,106 62,98 54,80 62,62" fill="#FFFFFF" stroke="#D7D2DE" stroke-width="1.2"/>' +
    '<polygon points="52,102 102,52 108,58 58,108" fill="#E8628A"/>' +
    '<polygon points="52,102 102,52 105,55 55,105" fill="#F28CA6"/>' +
    '<polygon points="48,108 53,113 48,118 43,113" fill="#3FB5AE"/>' +
    '<polygon points="112,42 117,47 112,52 107,47" fill="#26242B"/>' +
    '</svg>'
});
