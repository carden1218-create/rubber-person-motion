window.SHAHE_ICONS = window.SHAHE_ICONS || {};
Object.assign(window.SHAHE_ICONS, {
  // 撤销：折角棱面回退箭 + 粉色箭簇与基准刻度
  tool_undo: '<svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">' +
    '<polygon points="6,14 15,7 15,12 12,14 15,16 15,21" fill="#F28CA6"/>' +
    '<polygon points="6,14 15,7 12,14" fill="#F9B5C7"/>' +
    '<polygon points="15,12 26,12 31,17 31,24 25,29 14,29 14,25 23,25 26.5,22 26.5,18.5 24,16 15,16" fill="#F2EFF5"/>' +
    '<polygon points="26,12 31,17 31,24 25,29 23,25 26.5,22 26.5,18.5 24,16" fill="#B8B1C6"/>' +
    '<line x1="8" y1="27" x2="12" y2="27" stroke="#3FB5AE" stroke-width="1.3"/>' +
    '<line x1="27" y1="8" x2="31" y2="8" stroke="#CFCAD6" stroke-width="1"/>' +
    '</svg>',

  // 重做：折角棱面前进箭 + 青绿箭簇与基准刻度
  tool_redo: '<svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">' +
    '<polygon points="30,14 21,7 21,12 24,14 21,16 21,21" fill="#3FB5AE"/>' +
    '<polygon points="30,14 21,7 24,14" fill="#7ADBD5"/>' +
    '<polygon points="21,12 10,12 5,17 5,24 11,29 22,29 22,25 13,25 9.5,22 9.5,18.5 12,16 21,16" fill="#F2EFF5"/>' +
    '<polygon points="10,12 5,17 5,24 11,29 13,25 9.5,22 9.5,18.5 12,16" fill="#B8B1C6"/>' +
    '<line x1="24" y1="27" x2="28" y2="27" stroke="#F28CA6" stroke-width="1.3"/>' +
    '<line x1="5" y1="8" x2="9" y2="8" stroke="#CFCAD6" stroke-width="1"/>' +
    '</svg>',

  // 随机：等轴刻面六面骰 + 粉青菱形点数与星芒
  tool_dice: '<svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">' +
    '<polygon points="18,4 31,11 18,18 5,11" fill="#F2EFF5"/>' +
    '<polygon points="5,11 18,18 18,32 5,25" fill="#CFCAD6"/>' +
    '<polygon points="31,11 18,18 18,32 31,25" fill="#8C859C"/>' +
    '<polygon points="18,9.2 21,11 18,12.8 15,11" fill="#E8628A"/>' +
    '<polygon points="9.5,16.5 11.7,17.8 9.5,19.1 7.3,17.8" fill="#14131A"/>' +
    '<polygon points="13.8,23.2 16,24.5 13.8,25.8 11.6,24.5" fill="#14131A"/>' +
    '<polygon points="22.5,19.2 24.7,20.5 22.5,21.8 20.3,20.5" fill="#7ADBD5"/>' +
    '<polygon points="26.8,16.7 29,18 26.8,19.3 24.6,18" fill="#7ADBD5"/>' +
    '<polygon points="24.6,23.7 26.8,25 24.6,26.3 22.4,25" fill="#F28CA6"/>' +
    '<polyline points="4,8 4,4 8,4" stroke="#3FB5AE" stroke-width="1.1"/>' +
    '<polyline points="32,28 32,32 28,32" stroke="#F28CA6" stroke-width="1.1"/>' +
    '</svg>',

  // 保存：斜切档案匣 + 青绿金属滑片与粉色印刻槽
  tool_save: '<svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">' +
    '<polygon points="6,5 25,5 31,11 31,31 6,31" fill="#F2EFF5"/>' +
    '<polygon points="25,5 31,11 31,31 20,31 20,16 25,11" fill="#CFCAD6"/>' +
    '<polygon points="11,5 23,5 23,14 11,14" fill="#3FB5AE"/>' +
    '<polygon points="18,5 23,5 23,14 18,14" fill="#257D78"/>' +
    '<polygon points="19.5,7 21.5,7 21.5,12 19.5,12" fill="#14131A"/>' +
    '<polygon points="10,20 26,20 26,31 10,31" fill="#1D1B26"/>' +
    '<polygon points="12,22 24,22 24,24.5 12,24.5" fill="#F28CA6"/>' +
    '<line x1="12" y1="27.5" x2="21" y2="27.5" stroke="#CFCAD6" stroke-width="1.2"/>' +
    '<line x1="4" y1="16" x2="4" y2="24" stroke="#F28CA6" stroke-width="1.1"/>' +
    '</svg>',

  // 截图：棱角取景框 + 八边镜头与粉色快门角标
  tool_camera: '<svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">' +
    '<polygon points="12,8 15,5 22,5 25,8 31,10 32,28 5,28 5,10" fill="#F2EFF5"/>' +
    '<polygon points="22,5 25,8 31,10 32,28 19,28 19,8" fill="#CFCAD6"/>' +
    '<polygon points="7,8 12,8 11,10 7,10" fill="#F28CA6"/>' +
    '<polygon points="18,11.5 23.5,14 24.5,20.5 19.5,25 13.5,24 12,18 15,13" fill="#14131A"/>' +
    '<polygon points="18,13.5 22,15.5 22.5,20 19,23 14.5,22 14,17.5" fill="#3FB5AE"/>' +
    '<polygon points="18,15.8 20.5,18.3 18,20.8 15.5,18.3" fill="#14131A"/>' +
    '<polygon points="15.5,15.2 17.5,15.2 16.2,17" fill="#F2EFF5"/>' +
    '<polygon points="26,12 29,12 29,14.5 26,14.5" fill="#E8628A"/>' +
    '<polyline points="3,7 3,3 7,3" stroke="#CFCAD6" stroke-width="1"/>' +
    '<polyline points="33,29 33,33 29,33" stroke="#3FB5AE" stroke-width="1"/>' +
    '</svg>',

  // 选中对勾徽章：斜切粉红棱片 + 深墨锐利对勾
  ui_check: '<svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">' +
    '<polygon points="4,2 26,2 26,22 22,26 2,26 2,6" fill="#F28CA6"/>' +
    '<polygon points="16,2 26,2 26,22 22,26 14,26" fill="#E8628A"/>' +
    '<polygon points="7.5,14.2 10.2,11.5 13,14.8 19.2,7.8 21.8,10.2 12.8,20.2" fill="#14131A"/>' +
    '<polygon points="5,5 8.5,5 5,8.5" fill="#F2EFF5" opacity="0.85"/>' +
    '</svg>',

  // 拖动旋转提示图标：双折轨道箭 + 中心四角星
  ui_rotate: '<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">' +
    '<path d="M5 14 L9 8 L23 8 L27 13" stroke="#CFCAD6" stroke-width="1.4" fill="none"/>' +
    '<polygon points="27,13 28.5,8.5 23.5,11" fill="#F28CA6"/>' +
    '<path d="M27 18 L23 24 L9 24 L5 19" stroke="#CFCAD6" stroke-width="1.4" fill="none"/>' +
    '<polygon points="5,19 3.5,23.5 8.5,21" fill="#3FB5AE"/>' +
    '<polygon points="16,11.5 17.5,14.8 21,16 17.5,17.2 16,20.5 14.5,17.2 11,16 14.5,14.8" fill="#F2EFF5"/>' +
    '</svg>',

  // 「无」卡片专属图形：八边空位准星 + 粉灰斜切斩线
  ui_none: '<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">' +
    '<polyline points="20,34 20,20 34,20" stroke="#7E788E" stroke-width="1.4"/>' +
    '<polyline points="100,86 100,100 86,100" stroke="#7E788E" stroke-width="1.4"/>' +
    '<line x1="60" y1="16" x2="60" y2="28" stroke="#CFCAD6" stroke-width="1" opacity="0.5"/>' +
    '<line x1="60" y1="92" x2="60" y2="104" stroke="#CFCAD6" stroke-width="1" opacity="0.5"/>' +
    '<line x1="16" y1="60" x2="28" y2="60" stroke="#CFCAD6" stroke-width="1" opacity="0.5"/>' +
    '<line x1="92" y1="60" x2="104" y2="60" stroke="#CFCAD6" stroke-width="1" opacity="0.5"/>' +
    '<polygon points="44,28 76,28 92,44 92,76 76,92 44,92 28,76 28,44" fill="#23212E" stroke="#6E687E" stroke-width="1.4"/>' +
    '<polygon points="48,36 72,36 84,48 84,72 72,84 48,84 36,72 36,48" fill="#191822" stroke="#454155" stroke-width="1"/>' +
    '<polygon points="34,82 82,34 88,40 40,88" fill="#F28CA6"/>' +
    '<polygon points="58,58 82,34 88,40 64,64" fill="#E8628A"/>' +
    '<polygon points="34,82 40,88 31,91" fill="#F2EFF5"/>' +
    '<polygon points="88,29 90,33.5 94.5,35.5 90,37.5 88,42 86,37.5 81.5,35.5 86,33.5" fill="#3FB5AE"/>' +
    '</svg>'
});
