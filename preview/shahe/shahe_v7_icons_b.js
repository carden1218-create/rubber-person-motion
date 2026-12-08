window.SHAHE_ICONS = Object.assign(window.SHAHE_ICONS || {}, {
  // 1. 撤销：刻面古铜金回弯箭头（左上受光 + 毛笔粗细墨线）
  tool_undo: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="tu-lit" x1="10%" y1="10%" x2="90%" y2="90%">
        <stop offset="0%" stop-color="#F6D782"/>
        <stop offset="100%" stop-color="#C98E32"/>
      </linearGradient>
      <linearGradient id="tu-shd" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#B67B24"/>
        <stop offset="100%" stop-color="#7A4C10"/>
      </linearGradient>
    </defs>
    <!-- 箭头刻面（亮面与暗面） -->
    <polygon points="8,26 27,10 27,21 44,21 55,32 45,32 39,29 27,29 27,34" fill="url(#tu-lit)"/>
    <polygon points="8,26 27,34 27,42" fill="url(#tu-shd)"/>
    <polygon points="45,32 55,32 55,46 44,54 37,51 45,42" fill="url(#tu-shd)"/>
    <path d="M12 26 L27 21 L43 24" stroke="#FFF4C8" stroke-width="1.3" stroke-opacity="0.72"/>
    <!-- 毛笔外轮廓 -->
    <path d="M8 26 L27 10 V21 H44 L55 32 V46 L44 54 L37 50 L44 42 V33 L39 29 H27 V42 Z" stroke="#1E130C" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M8 26 L27 10" stroke="#1E130C" stroke-width="4.2" stroke-linecap="round"/>
    <path d="M31 21 H43" stroke="#FAF2E0" stroke-width="1.1" stroke-dasharray="3 3" opacity="0.72"/>
  </svg>`,

  // 2. 重做：刻面古铜金右弯箭头
  tool_redo: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="tr-lit" x1="10%" y1="10%" x2="90%" y2="90%">
        <stop offset="0%" stop-color="#F6D782"/>
        <stop offset="100%" stop-color="#C98E32"/>
      </linearGradient>
      <linearGradient id="tr-shd" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#B67B24"/>
        <stop offset="100%" stop-color="#7A4C10"/>
      </linearGradient>
    </defs>
    <!-- 箭头刻面 -->
    <polygon points="56,26 37,10 37,21 20,21 9,32 19,32 25,29 37,29 37,34" fill="url(#tr-lit)"/>
    <polygon points="56,26 37,34 37,42" fill="url(#tr-shd)"/>
    <polygon points="19,32 9,32 9,46 20,54 27,51 19,42" fill="url(#tr-shd)"/>
    <path d="M52 26 L37 21 L21 24" stroke="#FFF4C8" stroke-width="1.3" stroke-opacity="0.72"/>
    <!-- 毛笔外轮廓 -->
    <path d="M56 26 L37 10 V21 H20 L9 32 V46 L20 54 L27 50 L20 42 V33 L25 29 H37 V42 Z" stroke="#1E130C" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M56 26 L37 10" stroke="#1E130C" stroke-width="4.2" stroke-linecap="round"/>
    <path d="M21 21 H33" stroke="#FAF2E0" stroke-width="1.1" stroke-dasharray="3 3" opacity="0.72"/>
  </svg>`,

  // 3. 随机：等轴刻面骨骰子（三面平涂明暗 + 朱红一点）
  tool_dice: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <!-- 顶面（最亮暖象牙白） -->
    <polygon points="32,8 54,19 32,30 10,19" fill="#FFF7E4"/>
    <!-- 左面（受光中调） -->
    <polygon points="10,19 32,30 32,56 10,44" fill="#E8D4AE"/>
    <!-- 右面（暗面） -->
    <polygon points="32,30 54,19 54,44 32,56" fill="#C4A676"/>
    <!-- 棱线高光 -->
    <path d="M11 19.5 L32 30 L53 19.5 M32 30 V55" stroke="#FFFDF6" stroke-width="1.3" stroke-opacity="0.75"/>
    <!-- 顶面朱红一点 -->
    <polygon points="32,15 37,18 32,22 27,18" fill="#C83424"/>
    <!-- 左面三点 -->
    <circle cx="16.5" cy="29.5" r="2.5" fill="#1E130C"/>
    <circle cx="21.5" cy="37.5" r="2.5" fill="#1E130C"/>
    <circle cx="26.5" cy="45.5" r="2.5" fill="#1E130C"/>
    <!-- 右面四点 -->
    <circle cx="38.5" cy="34.5" r="2.3" fill="#1E130C"/>
    <circle cx="48" cy="29.5" r="2.3" fill="#1E130C"/>
    <circle cx="38.5" cy="46" r="2.3" fill="#1E130C"/>
    <circle cx="48" cy="41" r="2.3" fill="#1E130C"/>
    <!-- 毛笔外轮廓 -->
    <polygon points="32,8 54,19 54,44 32,56 10,44 10,19" stroke="#1E130C" stroke-width="3.4" stroke-linejoin="round"/>
    <path d="M10 19 L32 30 L54 19 M32 30 V56" stroke="#1E130C" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M16 16 L28 10" stroke="#FAF2E0" stroke-width="1.1" stroke-dasharray="3 3" opacity="0.75"/>
  </svg>`,

  // 4. 保存：刻面寿山石印章 + 朱砂印台
  tool_seal: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="tsl-stone" x1="10%" y1="10%" x2="90%" y2="90%">
        <stop offset="0%" stop-color="#F2D7A4"/>
        <stop offset="100%" stop-color="#BA8B46"/>
      </linearGradient>
    </defs>
    <!-- 朱砂印泥底座（刻面） -->
    <polygon points="8,45 56,45 59,55 5,55" fill="#C43022"/>
    <polygon points="8,45 32,45 32,55 5,55" fill="#DF4C38"/>
    <path d="M13 50 H51" stroke="#FFE0C8" stroke-width="1.6" stroke-linecap="round" opacity="0.75"/>
    <!-- 印纽（顶面多边形） -->
    <polygon points="24,18 27,9 37,9 40,18" fill="#E8C27C"/>
    <polygon points="32,9 37,9 40,18 32,18" fill="#B5823A"/>
    <!-- 印身刻面（左亮右暗） -->
    <polygon points="15,44 19,18 32,18 32,44" fill="url(#tsl-stone)"/>
    <polygon points="32,18 45,18 49,44 32,44" fill="#9E6F32"/>
    <!-- 印身古纹 -->
    <polygon points="24,25 40,25 40,37 24,37" fill="#5A3414" fill-opacity="0.22" stroke="#1E130C" stroke-width="2" stroke-linejoin="round"/>
    <path d="M32 25 V37 M24 31 H40" stroke="#1E130C" stroke-width="2"/>
    <!-- 毛笔外轮廓 -->
    <path d="M24 18 L27 9 H37 L40 18 H45 L49 44 H15 L19 18 Z" stroke="#1E130C" stroke-width="3.2" stroke-linejoin="round"/>
    <polygon points="8,45 56,45 59,55 5,55" stroke="#1E130C" stroke-width="3.0" stroke-linejoin="round"/>
    <path d="M21 20 L18 36" stroke="#FAF2E0" stroke-width="1.1" stroke-dasharray="3 3" opacity="0.72"/>
  </svg>`,

  // 5. 截图：刻面展开古画卷（低多边形山水画心）
  tool_scroll: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <!-- 左木轴 -->
    <polygon points="6,11 14,11 14,53 6,53" fill="#8C5828"/>
    <polygon points="6,11 10,11 10,53 6,53" fill="#B87E42"/>
    <rect x="7" y="7" width="6" height="4" fill="#E8BE5E" stroke="#1E130C" stroke-width="2"/>
    <rect x="7" y="53" width="6" height="4" fill="#E8BE5E" stroke="#1E130C" stroke-width="2"/>
    <!-- 右木轴 -->
    <polygon points="50,11 58,11 58,53 50,53" fill="#6E411A"/>
    <polygon points="50,11 54,11 54,53 50,53" fill="#9A6432"/>
    <rect x="51" y="7" width="6" height="4" fill="#E8BE5E" stroke="#1E130C" stroke-width="2"/>
    <rect x="51" y="53" width="6" height="4" fill="#E8BE5E" stroke="#1E130C" stroke-width="2"/>
    <!-- 画心宣纸与低多边形青山暖日 -->
    <rect x="14" y="14" width="36" height="36" fill="#FBF3E0"/>
    <polygon points="41,20 45,22 45,26 41,28 37,26 37,22" fill="#E26448"/>
    <polygon points="14,44 26,28 36,44" fill="#7CA382"/>
    <polygon points="26,28 36,44 29,44" fill="#527858"/>
    <polygon points="30,44 42,31 50,44" fill="#5A8264"/>
    <polygon points="14,44 50,44 50,50 14,50" fill="#E6D2AE"/>
    <!-- 毛笔外轮廓 -->
    <rect x="6" y="11" width="8" height="42" stroke="#1E130C" stroke-width="3.0" stroke-linejoin="round"/>
    <rect x="50" y="11" width="8" height="42" stroke="#1E130C" stroke-width="3.0" stroke-linejoin="round"/>
    <rect x="14" y="14" width="36" height="36" stroke="#1E130C" stroke-width="3.0" stroke-linejoin="round"/>
    <path d="M20 14 H42" stroke="#FAF2E0" stroke-width="1.1" stroke-dasharray="4 3" opacity="0.7"/>
  </svg>`,

  // 6. 随机次按钮：八角刻面古铜方孔钱
  tool_coin: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="tcn-lit" x1="10%" y1="10%" x2="90%" y2="90%">
        <stop offset="0%" stop-color="#F7DC8C"/>
        <stop offset="55%" stop-color="#D49E3E"/>
        <stop offset="100%" stop-color="#9A681E"/>
      </linearGradient>
    </defs>
    <!-- 十二边刻面铜钱身 -->
    <polygon points="32,7 45,10 54,19 57,32 54,45 45,54 32,57 19,54 10,45 7,32 10,19 19,10" fill="url(#tcn-lit)"/>
    <!-- 左上亮面斜切 -->
    <polygon points="32,7 19,10 10,19 7,32 19,32 23,23 32,19" fill="#FFF2BE" fill-opacity="0.52"/>
    <!-- 内郭与方孔 -->
    <polygon points="24,24 40,24 40,40 24,40" fill="#FAF2E0" stroke="#1E130C" stroke-width="2.8" stroke-linejoin="round"/>
    <!-- 四向刻纹 -->
    <path d="M32 13 V19 M32 45 V51 M13 32 H19 M45 32 H51" stroke="#4D2E0A" stroke-width="2.8" stroke-linecap="round"/>
    <!-- 毛笔外轮廓 -->
    <polygon points="32,7 45,10 54,19 57,32 54,45 45,54 32,57 19,54 10,45 7,32 10,19 19,10" stroke="#1E130C" stroke-width="3.4" stroke-linejoin="round"/>
    <path d="M19 10 L32 7 L45 10" stroke="#FAF2E0" stroke-width="1.1" stroke-dasharray="3 3" opacity="0.7"/>
  </svg>`,

  // 7. 重置：刻面折线回旋箭头
  tool_reset: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="trs-gold" x1="10%" y1="10%" x2="90%" y2="90%">
        <stop offset="0%" stop-color="#F5D37A"/>
        <stop offset="100%" stop-color="#A86E22"/>
      </linearGradient>
    </defs>
    <!-- 刻面多边形环箭 -->
    <polygon points="48,14 55,27 39,27 43,22 33,18 22,22 18,32 22,42 32,46 43,42 46,36 53,40 48,49 32,55 16,49 10,32 16,15 32,9 44,13" fill="url(#trs-gold)"/>
    <polygon points="10,32 16,15 32,9 33,18 22,22 18,32" fill="#FFF0B8" fill-opacity="0.48"/>
    <!-- 毛笔外轮廓 -->
    <polygon points="48,14 55,27 39,27 43,22 33,18 22,22 18,32 22,42 32,46 43,42 46,36 53,40 48,49 32,55 16,49 10,32 16,15 32,9 44,13" stroke="#1E130C" stroke-width="3.2" stroke-linejoin="round"/>
    <path d="M18 15 L30 10" stroke="#FAF2E0" stroke-width="1.1" stroke-dasharray="3 3" opacity="0.72"/>
  </svg>`,

  // 8. 视角正面：刻面古铜环 + 正面低多边形粉色小人（双圆蓝眼）
  view_front: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="vf-ring" x1="10%" y1="10%" x2="90%" y2="90%">
        <stop offset="0%" stop-color="#F2D17A"/>
        <stop offset="55%" stop-color="#C68E34"/>
        <stop offset="100%" stop-color="#7E5214"/>
      </linearGradient>
    </defs>
    <!-- 十二边古铜外框与内宣纸底 -->
    <polygon points="32,5 46,9 55,18 59,32 55,46 46,55 32,59 18,55 9,46 5,32 9,18 18,9" fill="url(#vf-ring)" stroke="#1E130C" stroke-width="3.2" stroke-linejoin="round"/>
    <polygon points="32,11 43,14 50,21 53,32 50,43 43,50 32,53 21,50 14,43 11,32 14,21 21,14" fill="#F8EED8" stroke="#4D2F0E" stroke-width="1.8" stroke-linejoin="round"/>
    <!-- 正面粉色刻面小人 -->
    <polygon points="24,19 32,16 32,35 23,33 22,25" fill="#F9AEC2"/>
    <polygon points="32,16 40,19 42,25 41,33 32,35" fill="#E06288"/>
    <polygon points="15,43 24,36 32,36 32,52 17,50" fill="#F28CA6"/>
    <polygon points="32,36 40,36 49,43 47,50 32,52" fill="#D94F78"/>
    <!-- 标志大白眼 + 蓝灰瞳孔 -->
    <circle cx="27.2" cy="25.5" r="3.6" fill="#FFFFFF"/>
    <circle cx="36.8" cy="25.5" r="3.6" fill="#FFFFFF"/>
    <circle cx="27.4" cy="25.5" r="1.9" fill="#39558B"/>
    <circle cx="36.6" cy="25.5" r="1.9" fill="#39558B"/>
    <!-- 小人墨线轮廓 -->
    <path d="M17 49 L15 43 L24 36 L23 33 L22 25 L24 19 L32 16 L40 19 L42 25 L41 33 L40 36 L49 43 L47 49" stroke="#1E130C" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
  </svg>`,

  // 9. 视角侧面：刻面古铜环 + 明显朝左的侧面轮廓粉色小人（单眼靠前）
  view_side: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="vs-ring" x1="10%" y1="10%" x2="90%" y2="90%">
        <stop offset="0%" stop-color="#F2D17A"/>
        <stop offset="55%" stop-color="#C68E34"/>
        <stop offset="100%" stop-color="#7E5214"/>
      </linearGradient>
    </defs>
    <!-- 十二边古铜外框与内底 -->
    <polygon points="32,5 46,9 55,18 59,32 55,46 46,55 32,59 18,55 9,46 5,32 9,18 18,9" fill="url(#vs-ring)" stroke="#1E130C" stroke-width="3.2" stroke-linejoin="round"/>
    <polygon points="32,11 43,14 50,21 53,32 50,43 43,50 32,53 21,50 14,43 11,32 14,21 21,14" fill="#F8EED8" stroke="#4D2F0E" stroke-width="1.8" stroke-linejoin="round"/>
    <!-- 明显侧面轮廓的粉色低多边形小人（面朝左：额头微突、后脑圆坡、侧肩窄身） -->
    <polygon points="22,22 27,16 34,16 33,35 23,34 20,28" fill="#F9AEC2"/>
    <polygon points="34,16 42,20 43,29 39,36 33,35" fill="#DC5880"/>
    <!-- 侧面颈胸与侧臂刻面 -->
    <polygon points="21,42 25,35 34,35 34,52 21,50" fill="#F28CA6"/>
    <polygon points="34,35 42,38 45,50 34,52" fill="#CF456F"/>
    <!-- 侧臂前棱 -->
    <polygon points="28,40 36,40 37,51 29,51" fill="#F59AB2" stroke="#B83B62" stroke-width="1.2" stroke-linejoin="round"/>
    <!-- 侧面单眼（靠左额边缘，一眼看出是侧面） -->
    <ellipse cx="25.2" cy="24.8" rx="3.2" ry="3.8" fill="#FFFFFF"/>
    <circle cx="24.2" cy="24.8" r="1.8" fill="#39558B"/>
    <!-- 侧面小人墨线轮廓 -->
    <path d="M21 50 L21 42 L25 35 L23 33 L20 28 L22 22 L27 16 L34 16 L42 20 L43 29 L39 36 L42 38 L45 50" stroke="#1E130C" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
  </svg>`,

  // 10. 视角背面：刻面古铜环 + 背面粉色小人（无眼，清晰背脊刻面）
  view_back: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="vb-ring" x1="10%" y1="10%" x2="90%" y2="90%">
        <stop offset="0%" stop-color="#F2D17A"/>
        <stop offset="55%" stop-color="#C68E34"/>
        <stop offset="100%" stop-color="#7E5214"/>
      </linearGradient>
    </defs>
    <!-- 十二边古铜外框与内底 -->
    <polygon points="32,5 46,9 55,18 59,32 55,46 46,55 32,59 18,55 9,46 5,32 9,18 18,9" fill="url(#vb-ring)" stroke="#1E130C" stroke-width="3.2" stroke-linejoin="round"/>
    <polygon points="32,11 43,14 50,21 53,32 50,43 43,50 32,53 21,50 14,43 11,32 14,21 21,14" fill="#F8EED8" stroke="#4D2F0E" stroke-width="1.8" stroke-linejoin="round"/>
    <!-- 背面粉色刻面小人（较深背光面 + 中脊折线，无眼） -->
    <polygon points="24,19 32,16 32,35 23,33 22,25" fill="#E87496"/>
    <polygon points="32,16 40,19 42,25 41,33 32,35" fill="#C9446E"/>
    <polygon points="15,43 24,36 32,36 32,52 17,50" fill="#DF6489"/>
    <polygon points="32,36 40,36 49,43 47,50 32,52" fill="#B83860"/>
    <!-- 后脑与背脊低多边形棱线 -->
    <path d="M32 17 V51 M23 33 L32 36 L41 33" stroke="#F8B0C4" stroke-width="1.4" stroke-opacity="0.65"/>
    <!-- 背面外轮廓 -->
    <path d="M17 49 L15 43 L24 36 L23 33 L22 25 L24 19 L32 16 L40 19 L42 25 L41 33 L40 36 L49 43 L47 49" stroke="#1E130C" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
  </svg>`,

  // 11. 牌匾左侧鎏金刻面祥云
  deco_cloud_l: `<svg viewBox="0 0 64 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="dcl-gold" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#FFF5C4"/>
        <stop offset="50%" stop-color="#EBC25E"/>
        <stop offset="100%" stop-color="#B07A22"/>
      </linearGradient>
    </defs>
    <!-- 刻面祥云亮暗面 -->
    <polygon points="6,23 14,15 24,15 32,7 45,9 51,16 58,18 54,24 10,24" fill="url(#dcl-gold)"/>
    <polygon points="32,7 45,9 41,17 24,15" fill="#FFF7D4" fill-opacity="0.58"/>
    <polygon points="10,24 54,24 58,18 44,21 20,21" fill="#A6701E" fill-opacity="0.55"/>
    <path d="M6 23 L14 15 H24 L32 7 L45 9 L51 16 L58 18 L54 24 H10 Z" stroke="#FFF4C2" stroke-width="1.3" stroke-linejoin="round"/>
  </svg>`,

  // 12. 牌匾右侧鎏金刻面祥云
  deco_cloud_r: `<svg viewBox="0 0 64 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="dcr-gold" x1="100%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#FFF5C4"/>
        <stop offset="50%" stop-color="#EBC25E"/>
        <stop offset="100%" stop-color="#B07A22"/>
      </linearGradient>
    </defs>
    <polygon points="58,23 50,15 40,15 32,7 19,9 13,16 6,18 10,24 54,24" fill="url(#dcr-gold)"/>
    <polygon points="32,7 19,9 23,17 40,15" fill="#FFF7D4" fill-opacity="0.58"/>
    <polygon points="54,24 10,24 6,18 20,21 44,21" fill="#A6701E" fill-opacity="0.55"/>
    <path d="M58 23 L50 15 H40 L32 7 L19 9 L13 16 L6 18 L10 24 H54 Z" stroke="#FFF4C2" stroke-width="1.3" stroke-linejoin="round"/>
  </svg>`
});
