window.SHAHE_ICONS = window.SHAHE_ICONS || {};
Object.assign(window.SHAHE_ICONS, {
  // 0: 身体 — 低多边形折面半身轮廓 + 粉色胸前刻面点睛
  tab_body: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <polygon points="16,15 24,18 22,27 16,27" fill="#F28CA6"/>
    <polygon points="16,4 20.5,6 20,11.5 16,13.2 12,11.5 11.5,6" stroke="#2F3E42" stroke-width="1.9" stroke-linejoin="miter"/>
    <path d="M13.5 13.5L7.5 16.5L6.5 26.5H25.5L24.5 16.5L18.5 13.5" stroke="#2F3E42" stroke-width="1.9" stroke-linejoin="miter"/>
    <line x1="16" y1="13.5" x2="16" y2="26.5" stroke="#2F3E42" stroke-width="1.2" stroke-dasharray="2 2"/>
    <polygon points="14.2,8.2 15.2,7.2 15.2,9.2" fill="#2F3E42"/>
    <polygon points="17.8,8.2 16.8,7.2 16.8,9.2" fill="#2F3E42"/>
  </svg>`,

  // 1: 头部 — 棱角头部轮廓配折纸斜刘海 + 青绿发冠刻面
  tab_head: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <polygon points="11,9.5 18.5,5 24.5,9.5 21,13 13.5,12" fill="#4FB3A9"/>
    <polygon points="9.5,11 16.5,4.8 23.8,9.5 24.5,16.5 21,23.5 16,26.5 11,23.5 8.5,16.5" stroke="#2F3E42" stroke-width="1.9" stroke-linejoin="miter"/>
    <polyline points="9.5,14 14.5,12 19.5,14.5 24,11.5" stroke="#2F3E42" stroke-width="1.6" stroke-linejoin="miter"/>
    <line x1="13" y1="25" x2="13" y2="28" stroke="#2F3E42" stroke-width="1.6"/>
    <line x1="19" y1="25" x2="19" y2="28" stroke="#2F3E42" stroke-width="1.6"/>
  </svg>`,

  // 2: 眼睛 — 几何棱角菱形眼框 + 青绿虹膜半刻面
  tab_eyes: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <polygon points="16,11.5 11.8,16 16,20.5" fill="#4FB3A9"/>
    <polygon points="3.5,16 10.5,9.5 21.5,9.5 28.5,16 21.5,22.5 10.5,22.5" stroke="#2F3E42" stroke-width="1.9" stroke-linejoin="miter"/>
    <polygon points="16,11.5 20.5,16 16,20.5 11.5,16" stroke="#2F3E42" stroke-width="1.6" stroke-linejoin="miter"/>
    <polygon points="16,14 18,16 16,18 14,16" fill="#2F3E42"/>
    <line x1="25" y1="10.5" x2="28" y2="8" stroke="#2F3E42" stroke-width="1.4"/>
    <line x1="7" y1="10.5" x2="4" y2="8" stroke="#2F3E42" stroke-width="1.4"/>
  </svg>`,

  // 3: 上衣 — 折面立领上衣 + 粉色右胸门襟刻面
  tab_top: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <polygon points="16,8 22,9.5 22,19 16,17" fill="#F28CA6"/>
    <polygon points="11.5,5.5 16,9.5 20.5,5.5 27.5,10 25,16.5 22,15 22,26.5 10,26.5 10,15 7,16.5 4.5,10" stroke="#2F3E42" stroke-width="1.9" stroke-linejoin="miter"/>
    <polyline points="11.5,5.5 16,12 20.5,5.5" stroke="#2F3E42" stroke-width="1.4" stroke-linejoin="miter"/>
    <line x1="16" y1="12" x2="16" y2="26.5" stroke="#2F3E42" stroke-width="1.3"/>
  </svg>`,

  // 4: 裤子 — 利落几何长裤 + 青绿裤腿侧刻面
  tab_pants: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <polygon points="17.5,11 22.8,11 23.8,26.5 19,26.5" fill="#4FB3A9"/>
    <polygon points="8.5,5.5 23.5,5.5 24.5,27 18.2,27 16,15.5 13.8,27 7.5,27" stroke="#2F3E42" stroke-width="1.9" stroke-linejoin="miter"/>
    <line x1="8.5" y1="9.8" x2="23.5" y2="9.8" stroke="#2F3E42" stroke-width="1.5"/>
    <line x1="16" y1="5.5" x2="16" y2="12.5" stroke="#2F3E42" stroke-width="1.4"/>
    <line x1="8" y1="23.8" x2="14" y2="23.8" stroke="#2F3E42" stroke-width="1.2"/>
    <line x1="18" y1="23.8" x2="24" y2="23.8" stroke="#2F3E42" stroke-width="1.2"/>
  </svg>`,

  // 5: 鞋 — 低多边形侧面运动鞋 + 粉色鞋帮折面
  tab_shoes: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <polygon points="10,14 17.5,15.5 19.5,21.5 11.5,21.5" fill="#F28CA6"/>
    <polygon points="5.5,10 12,10 14.5,14.5 22,16.5 27.5,19.5 27.5,24 4.5,24 4.5,15" stroke="#2F3E42" stroke-width="1.9" stroke-linejoin="miter"/>
    <line x1="4.8" y1="21" x2="27.2" y2="21" stroke="#2F3E42" stroke-width="1.5"/>
    <line x1="15.5" y1="15" x2="18.2" y2="13.2" stroke="#2F3E42" stroke-width="1.4"/>
    <line x1="18.5" y1="16.2" x2="21" y2="14.5" stroke="#2F3E42" stroke-width="1.4"/>
  </svg>`,

  // 6: 配饰 — 几何晶体挂坠与链条 + 粉色半面折射
  tab_acc: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <polygon points="16,13 10.2,19.5 16,27.5" fill="#F28CA6"/>
    <polyline points="7.5,5.5 16,13 24.5,5.5" stroke="#2F3E42" stroke-width="1.8" stroke-linejoin="miter"/>
    <polygon points="16,12.5 22,19.5 16,27.8 10,19.5" stroke="#2F3E42" stroke-width="1.9" stroke-linejoin="miter"/>
    <line x1="16" y1="12.5" x2="16" y2="27.8" stroke="#2F3E42" stroke-width="1.3"/>
    <line x1="10" y1="19.5" x2="22" y2="19.5" stroke="#2F3E42" stroke-width="1.2"/>
  </svg>`,

  // 7: 颜色 — 纪念碑谷式扇形叠层色卡 + 粉青双刻面
  tab_color: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <polygon points="14,6 22,7.5 18.5,24.5 11.5,23" fill="#4FB3A9"/>
    <polygon points="18,9.5 26.5,14 19,25.5 12.5,22" fill="#F28CA6"/>
    <polygon points="6.5,7 14,7 14,25.5 6.5,25.5" fill="#F7F6F1" stroke="#2F3E42" stroke-width="1.8" stroke-linejoin="miter"/>
    <polyline points="14,8.2 21.8,9.5 18.8,24.2" stroke="#2F3E42" stroke-width="1.7" stroke-linejoin="miter"/>
    <polyline points="20.6,12.2 26.5,15.5 18.8,25.8 14,23.6" stroke="#2F3E42" stroke-width="1.7" stroke-linejoin="miter"/>
    <circle cx="10.2" cy="22" r="1.4" fill="#2F3E42"/>
  </svg>`,

  // 朱红方印章「沙」— 用于左上角竖排标题「沙河造人台」下方
  mark_seal: `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <polygon points="3,3 37,3 37,37 3,37" fill="#D6453D"/>
    <polygon points="6,6 34,6 34,34 6,34" fill="none" stroke="#F7F6F1" stroke-width="1.6"/>
    <!-- 印边微缺刻痕，增强篆刻手作感 -->
    <rect x="2" y="13" width="2.2" height="2.4" fill="#CFE0DC"/>
    <rect x="35.8" y="25" width="2.2" height="2.6" fill="#CFE0DC"/>
    <rect x="22" y="2" width="2.4" height="2" fill="#CFE0DC"/>
    <!-- 篆意几何「沙」字（阳文奶白刻线，清晰易认） -->
    <!-- 左侧三点水 -->
    <polygon points="10.5,11 13.8,11 13.8,14 10.5,14" fill="#F7F6F1"/>
    <polygon points="9.8,17.5 13.5,17.5 13.5,20.5 9.8,20.5" fill="#F7F6F1"/>
    <polygon points="10.2,27.5 14.2,23.5 15.6,25 11.8,29.5" fill="#F7F6F1"/>
    <!-- 右侧「少」字：中竖钩 + 左右两点 + 长斜撇 -->
    <rect x="22" y="10" width="2.6" height="12.5" fill="#F7F6F1"/>
    <polygon points="17.2,14.5 19.6,14.5 18.6,20.5 16.4,20" fill="#F7F6F1"/>
    <polygon points="27,14 29.4,14 30.8,19.8 28.4,20.4" fill="#F7F6F1"/>
    <polygon points="28.6,20.8 30.6,22.2 18.2,30.5 16.4,28.8" fill="#F7F6F1"/>
  </svg>`
});
