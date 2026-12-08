window.SHAHE_ICONS = window.SHAHE_ICONS || {};
Object.assign(window.SHAHE_ICONS, {
  // 撤销 — 棱角阶梯折线回转箭头 + 粉色箭头刻面
  tool_undo: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <polygon points="6,13 13.5,7.5 13.5,18.5" fill="#F28CA6"/>
    <polygon points="6,13 13.5,7.5 13.5,18.5" stroke="#2F3E42" stroke-width="1.8" stroke-linejoin="miter"/>
    <polyline points="13.5,13 22.5,13 26,16.5 26,21.5 22.5,24.5 13,24.5" stroke="#2F3E42" stroke-width="1.9" stroke-linejoin="miter"/>
    <polygon points="10,24.5 11.8,22.7 13.6,24.5 11.8,26.3" fill="#2F3E42"/>
  </svg>`,

  // 重做 — 棱角阶梯折线前进箭头 + 青绿箭头刻面
  tool_redo: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <polygon points="26,13 18.5,7.5 18.5,18.5" fill="#4FB3A9"/>
    <polygon points="26,13 18.5,7.5 18.5,18.5" stroke="#2F3E42" stroke-width="1.8" stroke-linejoin="miter"/>
    <polyline points="18.5,13 9.5,13 6,16.5 6,21.5 9.5,24.5 19,24.5" stroke="#2F3E42" stroke-width="1.9" stroke-linejoin="miter"/>
    <polygon points="22,24.5 20.2,22.7 18.4,24.5 20.2,26.3" fill="#2F3E42"/>
  </svg>`,

  // 随机 — 等距多面体骰子（青绿左面 + 粉色右面）
  tool_dice: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <polygon points="16,4.5 26.5,10.5 16,16.5 5.5,10.5" fill="#F7F6F1"/>
    <polygon points="5.5,10.5 16,16.5 16,27.5 5.5,21.5" fill="#4FB3A9"/>
    <polygon points="26.5,10.5 16,16.5 16,27.5 26.5,21.5" fill="#F28CA6"/>
    <polygon points="16,4.5 26.5,10.5 26.5,21.5 16,27.5 5.5,21.5 5.5,10.5" stroke="#2F3E42" stroke-width="1.8" stroke-linejoin="miter"/>
    <polyline points="5.5,10.5 16,16.5 26.5,10.5" stroke="#2F3E42" stroke-width="1.6" stroke-linejoin="miter"/>
    <line x1="16" y1="16.5" x2="16" y2="27.5" stroke="#2F3E42" stroke-width="1.6"/>
    <circle cx="16" cy="10.5" r="1.5" fill="#2F3E42"/>
    <circle cx="9.2" cy="16.2" r="1.3" fill="#2F3E42"/>
    <circle cx="12.6" cy="21.2" r="1.3" fill="#2F3E42"/>
    <circle cx="21.2" cy="18.8" r="1.4" fill="#2F3E42"/>
  </svg>`,

  // 保存 — 切角几何存盘匣 + 粉色标签刻面
  tool_save: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <polygon points="10,17.5 22,17.5 22,26.5 10,26.5" fill="#F28CA6"/>
    <polygon points="6,5.5 21.5,5.5 26,10 26,26.5 6,26.5" stroke="#2F3E42" stroke-width="1.9" stroke-linejoin="miter"/>
    <polyline points="10.5,5.5 10.5,12.5 20,12.5 20,5.5" stroke="#2F3E42" stroke-width="1.6" stroke-linejoin="miter"/>
    <line x1="16.8" y1="7.5" x2="16.8" y2="10.8" stroke="#2F3E42" stroke-width="1.6"/>
    <polyline points="10,26.5 10,17.5 22,17.5 22,26.5" stroke="#2F3E42" stroke-width="1.6" stroke-linejoin="miter"/>
    <line x1="13" y1="21.5" x2="19" y2="21.5" stroke="#2F3E42" stroke-width="1.4"/>
  </svg>`,

  // 截图 — 棱角几何相机 + 青绿肩部刻面与六边形镜头
  tool_camera: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <polygon points="20.5,9.5 27,9.5 27,15.5 22.5,15.5" fill="#4FB3A9"/>
    <polygon points="5,10 10.5,10 12.8,6.5 19.2,6.5 21.5,10 27,10 27,25 5,25" stroke="#2F3E42" stroke-width="1.9" stroke-linejoin="miter"/>
    <polygon points="16,12.5 20.5,15 20.5,20 16,22.5 11.5,20 11.5,15" stroke="#2F3E42" stroke-width="1.7" stroke-linejoin="miter"/>
    <polygon points="16,15.5 18,16.7 18,18.8 16,20 14,18.8 14,16.7" fill="#2F3E42"/>
    <rect x="7.8" y="12.8" width="2.4" height="2" fill="#F28CA6"/>
  </svg>`,

  // 选中对勾徽章（用于粉色小圆角徽章内部）
  ui_check: `<svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <polyline points="4.2,10.4 8.2,14.4 16,6" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="square" stroke-linejoin="miter"/>
  </svg>`,

  // 拖动旋转 — 等距透视双向回旋折线 + 粉色箭头点睛
  ui_rotate: `<svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
    <polygon points="20.5,15.5 25,18 20.5,20.8" fill="#F28CA6"/>
    <polyline points="7.5,10 14,7.5 22,10.5 24,14 21.5,17.5" stroke="#2F3E42" stroke-width="1.7" stroke-linejoin="miter"/>
    <polyline points="20.5,18.2 14,20.5 6,17.5 4,14 6.8,10.5" stroke="#2F3E42" stroke-width="1.7" stroke-linejoin="miter"/>
    <polygon points="7.5,12.5 3.5,10 7.5,7.5" fill="#2F3E42"/>
    <polygon points="14,12.2 16,14 14,15.8 12,14" fill="#4FB3A9"/>
  </svg>`,

  // 「无」卡片占位图 — 纪念碑谷式等距空台菱格 + 利落斜线
  ui_none: `<svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg">
    <polygon points="48,18 76,48 48,78 20,48" fill="#E3ECE9"/>
    <polygon points="48,18 76,48 48,78 20,48" stroke="#2F3E42" stroke-width="2" stroke-dasharray="5 4" stroke-linejoin="miter"/>
    <polygon points="48,28 66,48 48,68 30,48" fill="#F7F6F1" stroke="#9BB2AE" stroke-width="1.4"/>
    <line x1="28" y1="68" x2="68" y2="28" stroke="#2F3E42" stroke-width="2.4" stroke-linecap="square"/>
    <polygon points="68,62 73,67 68,72 63,67" fill="#F28CA6"/>
    <polygon points="28,24 32,28 28,32 24,28" fill="#4FB3A9"/>
  </svg>`
});
