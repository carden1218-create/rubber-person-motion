(function () {
  'use strict';
  window.SHAHE_ICONS = window.SHAHE_ICONS || {};

  Object.assign(window.SHAHE_ICONS, {
    // 撤销：圆润左回弯箭头（带实心圆角箭簇）
    tool_undo:
      '<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<path d="M13.2 8.2C13.7 7.6 13.3 6.6 12.4 6.6C12 6.6 11.7 6.8 11.4 7L5.6 12.2C4.9 12.8 4.9 13.9 5.6 14.5L11.4 19.7C12.2 20.4 13.5 19.8 13.5 18.7V15.6H18.4C21.2 15.6 23.4 17.6 23.4 20.1C23.4 22.3 21.6 24 19.1 24.3C18.2 24.4 17.6 25.2 17.7 26.1C17.8 27 18.6 27.6 19.5 27.5C23.9 27 27 23.9 27 20.1C27 15.5 23.2 12 18.4 12H13.5V9.1C13.5 8.8 13.4 8.5 13.2 8.2Z" fill="currentColor"/>' +
        '<circle cx="13.8" cy="25.9" r="1.7" fill="currentColor" fill-opacity="0.34"/>' +
      '</svg>',

    // 重做：圆润右回弯箭头（与撤销镜像呼应）
    tool_redo:
      '<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<path d="M18.8 8.2C18.3 7.6 18.7 6.6 19.6 6.6C20 6.6 20.3 6.8 20.6 7L26.4 12.2C27.1 12.8 27.1 13.9 26.4 14.5L20.6 19.7C19.8 20.4 18.5 19.8 18.5 18.7V15.6H13.6C10.8 15.6 8.6 17.6 8.6 20.1C8.6 22.3 10.4 24 12.9 24.3C13.8 24.4 14.4 25.2 14.3 26.1C14.2 27 13.4 27.6 12.5 27.5C8.1 27 5 23.9 5 20.1C5 15.5 8.8 12 13.6 12H18.5V9.1C18.5 8.8 18.6 8.5 18.8 8.2Z" fill="currentColor"/>' +
        '<circle cx="18.2" cy="25.9" r="1.7" fill="currentColor" fill-opacity="0.34"/>' +
      '</svg>',

    // 随机：现代圆角五点骰子（带柔和立体底边与镂空圆点）
    tool_dice:
      '<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<rect x="7.2" y="7.8" width="19.6" height="19.6" rx="5.2" fill="currentColor" fill-opacity="0.28"/>' +
        '<path fill-rule="evenodd" clip-rule="evenodd" d="M10.4 5.2H20.8C23.7 5.2 26 7.5 26 10.4V20.8C26 23.7 23.7 26 20.8 26H10.4C7.5 26 5.2 23.7 5.2 20.8V10.4C5.2 7.5 7.5 5.2 10.4 5.2ZM10.8 12.6C11.9 12.6 12.8 11.7 12.8 10.6C12.8 9.5 11.9 8.6 10.8 8.6C9.7 8.6 8.8 9.5 8.8 10.6C8.8 11.7 9.7 12.6 10.8 12.6ZM20.4 12.6C21.5 12.6 22.4 11.7 22.4 10.6C22.4 9.5 21.5 8.6 20.4 8.6C19.3 8.6 18.4 9.5 18.4 10.6C18.4 11.7 19.3 12.6 20.4 12.6ZM15.6 17.6C16.7 17.6 17.6 16.7 17.6 15.6C17.6 14.5 16.7 13.6 15.6 13.6C14.5 13.6 13.6 14.5 13.6 15.6C13.6 16.7 14.5 17.6 15.6 17.6ZM10.8 22.6C11.9 22.6 12.8 21.7 12.8 20.6C12.8 19.5 11.9 18.6 10.8 18.6C9.7 18.6 8.8 19.5 8.8 20.6C8.8 21.7 9.7 22.6 10.8 22.6ZM20.4 22.6C21.5 22.6 22.4 21.7 22.4 20.6C22.4 19.5 21.5 18.6 20.4 18.6C19.3 18.6 18.4 19.5 18.4 20.6C18.4 21.7 19.3 22.6 20.4 22.6Z" fill="currentColor"/>' +
      '</svg>',

    // 保存：圆角现代存储卡片图标（顶部滑片与底部标签槽清晰可辨）
    tool_save:
      '<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<path fill-rule="evenodd" clip-rule="evenodd" d="M9.4 5.4H20.8C21.7 5.4 22.6 5.8 23.2 6.4L25.6 8.8C26.2 9.4 26.6 10.3 26.6 11.2V22.6C26.6 24.8 24.8 26.6 22.6 26.6H9.4C7.2 26.6 5.4 24.8 5.4 22.6V9.4C5.4 7.2 7.2 5.4 9.4 5.4ZM10.8 7.8C10.2 7.8 9.8 8.2 9.8 8.8V12.6C9.8 13.2 10.2 13.6 10.8 13.6H19.4C20 13.6 20.4 13.2 20.4 12.6V8.8C20.4 8.2 20 7.8 19.4 7.8H10.8ZM10.8 17.4C10.1 17.4 9.6 17.9 9.6 18.6V24.2H22.4V18.6C22.4 17.9 21.9 17.4 21.2 17.4H10.8Z" fill="currentColor"/>' +
        '<rect x="16.4" y="8.8" width="2.4" height="3.8" rx="1.1" fill="currentColor" fill-opacity="0.5"/>' +
        '<rect x="12.2" y="20.2" width="7.6" height="2" rx="1" fill="currentColor" fill-opacity="0.36"/>' +
      '</svg>',

    // 截图：圆润相机剪影（顶台取景器、圆形镜头环与柔和镜片质感）
    tool_camera:
      '<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<path fill-rule="evenodd" clip-rule="evenodd" d="M12.6 6.8C11.7 6.8 10.9 7.3 10.5 8.1L9.6 9.6H7.8C5.7 9.6 4 11.3 4 13.4V21.8C4 23.9 5.7 25.6 7.8 25.6H24.2C26.3 25.6 28 23.9 28 21.8V13.4C28 11.3 26.3 9.6 24.2 9.6H22.4L21.5 8.1C21.1 7.3 20.3 6.8 19.4 6.8H12.6ZM16 22.4C18.9 22.4 21.2 20.1 21.2 17.2C21.2 14.3 18.9 12 16 12C13.1 12 10.8 14.3 10.8 17.2C10.8 20.1 13.1 22.4 16 22.4ZM23.4 14.6C24.1 14.6 24.6 14.1 24.6 13.4C24.6 12.7 24.1 12.2 23.4 12.2C22.7 12.2 22.2 12.7 22.2 13.4C22.2 14.1 22.7 14.6 23.4 14.6Z" fill="currentColor"/>' +
        '<circle cx="16" cy="17.2" r="3" fill="currentColor"/>' +
        '<circle cx="14.9" cy="16.1" r="1" fill="#FFFFFF" fill-opacity="0.45"/>' +
      '</svg>',

    // 选中徽章对勾：饱满圆角实心对勾
    ui_check:
      '<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<path d="M25.6 9.4C26.4 10.2 26.4 11.5 25.6 12.3L14.5 23.4C13.7 24.2 12.4 24.2 11.6 23.4L6.4 18.2C5.6 17.4 5.6 16.1 6.4 15.3C7.2 14.5 8.5 14.5 9.3 15.3L13 19L22.7 9.4C23.5 8.6 24.8 8.6 25.6 9.4Z" fill="currentColor"/>' +
      '</svg>',

    // 拖动旋转提示图标：立体环绕轨道与双向流转箭头
    ui_rotate:
      '<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<path d="M26.5 14.2C26.5 10.6 21.8 8 16 8C10.2 8 5.5 10.6 5.5 14.2" stroke="currentColor" stroke-opacity="0.34" stroke-width="2.4" stroke-linecap="round"/>' +
        '<path d="M5.5 14.6C5.5 18.2 9.9 20.9 15.6 21H17.4" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>' +
        '<path d="M26.5 14.6C26.5 17 24.4 19.1 21.2 20.1" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>' +
        '<path d="M14.8 17.4C14.1 16.8 13 17.3 13 18.2V23.8C13 24.7 14.1 25.2 14.8 24.6L18.6 21.8C19.1 21.4 19.1 20.6 18.6 20.2L14.8 17.4Z" fill="currentColor"/>' +
      '</svg>',

    // 「无」卡片取消符号：干净现代圆环加斜杠
    ui_none:
      '<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<circle cx="16" cy="16" r="10.4" fill="currentColor" fill-opacity="0.1"/>' +
        '<path fill-rule="evenodd" clip-rule="evenodd" d="M16 4.8C9.8 4.8 4.8 9.8 4.8 16C4.8 22.2 9.8 27.2 16 27.2C22.2 27.2 27.2 22.2 27.2 16C27.2 9.8 22.2 4.8 16 4.8ZM8.4 16C8.4 11.8 11.8 8.4 16 8.4C17.6 8.4 19.1 8.9 20.3 9.7L9.7 20.3C8.9 19.1 8.4 17.6 8.4 16ZM23.6 16C23.6 20.2 20.2 23.6 16 23.6C14.4 23.6 12.9 23.1 11.7 22.3L22.3 11.7C23.1 12.9 23.6 14.4 23.6 16Z" fill="currentColor"/>' +
      '</svg>',

    // 小朱红「沙河」印章：全页唯一的东方印记，现代利落方章（矢量刻字，不依赖外部字体）
    mark_seal:
      '<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<rect x="2" y="2" width="28" height="28" rx="6" fill="#D94A43"/>' +
        '<rect x="4.2" y="4.2" width="23.6" height="23.6" rx="4" stroke="#FFF6F3" stroke-opacity="0.52" stroke-width="1.2"/>' +
        // 左半「沙」
        '<g stroke="#FFF8F5" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">' +
          '<path d="M7.6 8.4L8.8 9.6"/>' +
          '<path d="M7.2 13.4L8.6 14.4"/>' +
          '<path d="M7.4 21.8L8.8 18.2"/>' +
          '<path d="M12.6 8.2V17.4"/>' +
          '<path d="M10.5 11.2L10 15.2"/>' +
          '<path d="M14.5 11.2L15.1 14.8"/>' +
          '<path d="M14.8 16.4C13.8 19.8 11.8 22.1 9.6 23.4"/>' +
        '</g>' +
        // 右半「河」
        '<g stroke="#FFF8F5" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">' +
          '<path d="M17.2 8.4L18.4 9.6"/>' +
          '<path d="M16.8 13.4L18.2 14.4"/>' +
          '<path d="M17 21.8L18.4 18.2"/>' +
          '<path d="M19.4 9.2H25.2"/>' +
          '<path d="M23.8 9.4V22.2C23.8 23.1 23.2 23.5 22.2 23.2"/>' +
          '<rect x="19.6" y="13" width="2.8" height="4.2" rx="0.5" fill="none"/>' +
        '</g>' +
      '</svg>'
  });
})();
