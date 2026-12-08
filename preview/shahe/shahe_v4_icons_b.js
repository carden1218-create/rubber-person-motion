window.SHAHE_ICONS = Object.assign(window.SHAHE_ICONS || {}, {
  tool_undo: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
  <defs>
    <linearGradient id="tu_brz" x1="10%" y1="10%" x2="90%" y2="90%">
      <stop offset="0%" stop-color="#D9B063"/>
      <stop offset="50%" stop-color="#9A6C2E"/>
      <stop offset="100%" stop-color="#4A3217"/>
    </linearGradient>
  </defs>
  <ellipse cx="25" cy="28" rx="16" ry="12" fill="#3B2E24" fill-opacity="0.1"/>
  <!-- 铜牌阴刻回旋云尾箭头 -->
  <path d="M18.5 11.5 L8.5 20.5 L18.8 29.2 L18.5 23.6 C27.2 23.4 33.4 26.8 34.4 33.4 C34.8 36.0 33.2 38.4 30.2 38.8 C27.6 39.2 25.8 37.6 26.0 35.4 C26.2 33.8 27.6 33.0 29.0 33.4 C27.2 31.2 24.0 31.8 23.2 34.6 C22.2 38.2 25.6 41.6 30.8 41.2 C37.2 40.6 40.8 35.4 39.8 28.8 C38.6 20.8 30.8 16.4 18.6 16.8 Z" fill="url(#tu_brz)" stroke="#2A1D12" stroke-width="1.65" stroke-linejoin="round"/>
  <!-- 箭身鎏金高光与刻线 -->
  <path d="M11.6 20.4 L17.0 15.6 M19.6 19.6 C28.8 19.4 35.4 22.8 37.2 29.6" stroke="#F6DF9F" stroke-width="1.05" stroke-linecap="round" opacity="0.72"/>
  <path d="M23.5 21.8 L25.2 20.0 M28.5 22.8 L30.2 21.2 M33.0 25.2 L34.6 24.0" stroke="#2A1D12" stroke-width="0.9" stroke-linecap="round" opacity="0.65"/>
</svg>`,

  tool_redo: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
  <defs>
    <linearGradient id="tr_brz" x1="90%" y1="10%" x2="10%" y2="90%">
      <stop offset="0%" stop-color="#D9B063"/>
      <stop offset="50%" stop-color="#9A6C2E"/>
      <stop offset="100%" stop-color="#4A3217"/>
    </linearGradient>
  </defs>
  <ellipse cx="23" cy="28" rx="16" ry="12" fill="#3B2E24" fill-opacity="0.1"/>
  <!-- 铜牌阴刻前旋如意尾箭头 -->
  <path d="M29.5 11.5 L39.5 20.5 L29.2 29.2 L29.5 23.6 C20.8 23.4 14.6 26.8 13.6 33.4 C13.2 36.0 14.8 38.4 17.8 38.8 C20.4 39.2 22.2 37.6 22.0 35.4 C21.8 33.8 20.4 33.0 19.0 33.4 C20.8 31.2 24.0 31.8 24.8 34.6 C25.8 38.2 22.4 41.6 17.2 41.2 C10.8 40.6 7.2 35.4 8.2 28.8 C9.4 20.8 17.2 16.4 29.4 16.8 Z" fill="url(#tr_brz)" stroke="#2A1D12" stroke-width="1.65" stroke-linejoin="round"/>
  <path d="M36.4 20.4 L31.0 15.6 M28.4 19.6 C19.2 19.4 12.6 22.8 10.8 29.6" stroke="#F6DF9F" stroke-width="1.05" stroke-linecap="round" opacity="0.72"/>
  <path d="M24.5 21.8 L22.8 20.0 M19.5 22.8 L17.8 21.2 M15.0 25.2 L13.4 24.0" stroke="#2A1D12" stroke-width="0.9" stroke-linecap="round" opacity="0.65"/>
</svg>`,

  tool_dice: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
  <defs>
    <linearGradient id="td_top" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FBF3DF"/>
      <stop offset="100%" stop-color="#E2CFA6"/>
    </linearGradient>
    <linearGradient id="td_left" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#D7BC8A"/>
      <stop offset="100%" stop-color="#AC8850"/>
    </linearGradient>
    <linearGradient id="td_right" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#A57E46"/>
      <stop offset="100%" stop-color="#6F4F24"/>
    </linearGradient>
  </defs>
  <!-- 淡墨阴影 -->
  <ellipse cx="24.5" cy="40.5" rx="14.5" ry="3.8" fill="#3B2E24" fill-opacity="0.16"/>
  <!-- 骨雕六面骰子（顶栏随机） -->
  <path d="M24 7.5 L38.8 15.2 L24 23.0 L9.2 15.2 Z" fill="url(#td_top)" stroke="#2A1E14" stroke-width="1.55" stroke-linejoin="round"/>
  <path d="M9.2 15.2 L24 23.0 L24 39.2 L9.2 31.2 Z" fill="url(#td_left)" stroke="#2A1E14" stroke-width="1.55" stroke-linejoin="round"/>
  <path d="M38.8 15.2 L24 23.0 L24 39.2 L38.8 31.2 Z" fill="url(#td_right)" stroke="#2A1E14" stroke-width="1.55" stroke-linejoin="round"/>
  <!-- 棱线金边高光 -->
  <path d="M24 8.8 L37.2 15.4 M24 23.0 L24 37.8" stroke="#FFF6DF" stroke-width="0.9" opacity="0.65"/>
  <!-- 顶面朱红一点（传统红幺） -->
  <ellipse cx="24" cy="15.2" rx="3.1" ry="2.0" fill="#C43824" stroke="#5A1A10" stroke-width="0.7"/>
  <!-- 左面三点 -->
  <ellipse cx="13.4" cy="21.4" rx="1.6" ry="2.1" transform="rotate(-24 13.4 21.4)" fill="#2B1F16"/>
  <ellipse cx="16.6" cy="27.2" rx="1.6" ry="2.1" transform="rotate(-24 16.6 27.2)" fill="#2B1F16"/>
  <ellipse cx="19.8" cy="33.0" rx="1.6" ry="2.1" transform="rotate(-24 19.8 33.0)" fill="#2B1F16"/>
  <!-- 右面四点（两红两墨） -->
  <ellipse cx="28.6" cy="25.2" rx="1.5" ry="2.0" transform="rotate(24 28.6 25.2)" fill="#2B1F16"/>
  <ellipse cx="34.4" cy="22.0" rx="1.5" ry="2.0" transform="rotate(24 34.4 22.0)" fill="#C43824"/>
  <ellipse cx="28.6" cy="33.0" rx="1.5" ry="2.0" transform="rotate(24 28.6 33.0)" fill="#C43824"/>
  <ellipse cx="34.4" cy="29.8" rx="1.5" ry="2.0" transform="rotate(24 34.4 29.8)" fill="#2B1F16"/>
</svg>`,

  tool_seal: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
  <defs>
    <linearGradient id="ts_knob" x1="20%" y1="0%" x2="80%" y2="100%">
      <stop offset="0%" stop-color="#E4B865"/>
      <stop offset="55%" stop-color="#B07D35"/>
      <stop offset="100%" stop-color="#694518"/>
    </linearGradient>
    <linearGradient id="ts_body" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#C84630"/>
      <stop offset="100%" stop-color="#8B2416"/>
    </linearGradient>
  </defs>
  <!-- 底部朱砂印泥压印痕 -->
  <rect x="9.5" y="34.6" width="29" height="6.8" rx="1.6" fill="#C93B26" fill-opacity="0.88" stroke="#6E1C10" stroke-width="1.2"/>
  <path d="M13 38.0 L35 38.0" stroke="#F8E7D2" stroke-width="0.9" stroke-dasharray="4 2 2 2" opacity="0.65"/>
  <!-- 铜质印钮（云耳钮） -->
  <path d="M20.5 18.5 C19.4 13.8 20.6 9.4 24 9.0 C27.4 9.4 28.6 13.8 27.5 18.5 Z" fill="url(#ts_knob)" stroke="#2A1D12" stroke-width="1.5" stroke-linejoin="round"/>
  <circle cx="24" cy="13.0" r="1.5" fill="#F8E7C2" stroke="#2A1D12" stroke-width="0.9"/>
  <!-- 印台与朱红印身 -->
  <path d="M15.2 19.2 L32.8 19.2 L34.4 30.8 L13.6 30.8 Z" fill="url(#ts_body)" stroke="#2A1D12" stroke-width="1.55" stroke-linejoin="round"/>
  <rect x="11.8" y="30.6" width="24.4" height="3.6" rx="0.8" fill="url(#ts_knob)" stroke="#2A1D12" stroke-width="1.35"/>
  <!-- 印身阳刻篆纹回字格 -->
  <path d="M19.5 22.4 L28.5 22.4 L28.5 28.2 L19.5 28.2 Z M24 22.4 L24 28.2 M19.5 25.3 L28.5 25.3" stroke="#F4D48A" stroke-width="1.05" opacity="0.85"/>
  <path d="M17.2 21.0 L16.2 29.2" stroke="#F8E0B2" stroke-width="0.85" opacity="0.45"/>
</svg>`,

  tool_scroll: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
  <defs>
    <linearGradient id="tc_paper" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#FCF6E8"/>
      <stop offset="100%" stop-color="#EADCC0"/>
    </linearGradient>
    <linearGradient id="tc_rod" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#D9AA5C"/>
      <stop offset="50%" stop-color="#9A6828"/>
      <stop offset="100%" stop-color="#5A3912"/>
    </linearGradient>
  </defs>
  <!-- 淡墨投影 -->
  <rect x="9" y="13" width="32" height="24" rx="1" fill="#3B2E24" fill-opacity="0.12"/>
  <!-- 宣纸画芯与锦绫装裱边 -->
  <rect x="9.5" y="12.0" width="29" height="23.5" fill="#D5BA8C" stroke="#2A1E14" stroke-width="1.5"/>
  <rect x="12.8" y="14.6" width="22.4" height="18.2" fill="url(#tc_paper)" stroke="#8B6F46" stroke-width="0.9"/>
  <!-- 左右木质卷轴与铜轴头 -->
  <rect x="6.6" y="9.2" width="3.6" height="29.0" rx="1.4" fill="url(#tc_rod)" stroke="#2A1E14" stroke-width="1.35"/>
  <rect x="37.8" y="9.2" width="3.6" height="29.0" rx="1.4" fill="url(#tc_rod)" stroke="#2A1E14" stroke-width="1.35"/>
  <path d="M6.8 12.2 L10.0 12.2 M6.8 35.2 L10.0 35.2 M38.0 12.2 L41.2 12.2 M38.0 35.2 L41.2 35.2" stroke="#F8E2A6" stroke-width="0.95"/>
  <!-- 卷内淡墨山水与落日印点 -->
  <path d="M13.2 32.4 L18.8 23.2 L24.6 28.4 L29.4 22.0 L34.8 32.4 Z" fill="#5D7366" fill-opacity="0.72"/>
  <path d="M13.2 32.4 L20.4 26.8 L26.8 30.2 L34.8 27.6 L34.8 32.4 Z" fill="#3D4C44" fill-opacity="0.62"/>
  <circle cx="29.6" cy="18.6" r="2.1" fill="#C9422C" fill-opacity="0.86"/>
  <path d="M14.8 20.6 C18.2 19.6 21.6 19.8 24.4 20.8" stroke="#6B5C4A" stroke-width="0.85" stroke-linecap="round" opacity="0.55"/>
</svg>`,

  tool_coin: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
  <defs>
    <radialGradient id="tcn_g1" cx="35%" cy="32%" r="68%">
      <stop offset="0%" stop-color="#F2CE7A"/>
      <stop offset="55%" stop-color="#BA8736"/>
      <stop offset="100%" stop-color="#6B4817"/>
    </radialGradient>
    <radialGradient id="tcn_g2" cx="40%" cy="35%" r="65%">
      <stop offset="0%" stop-color="#E6BA62"/>
      <stop offset="60%" stop-color="#9B6B26"/>
      <stop offset="100%" stop-color="#563810"/>
    </radialGradient>
  </defs>
  <!-- 掷铜钱动势弧线（面板随机，与顶栏骰子区分） -->
  <path d="M7.5 29.0 C7.0 18.2 14.5 9.2 25.5 8.2" stroke="#8C5B24" stroke-width="1.35" stroke-linecap="round" stroke-dasharray="4 2.5"/>
  <path d="M40.5 18.8 C41.2 29.5 34.0 38.6 23.2 39.8" stroke="#8C5B24" stroke-width="1.25" stroke-linecap="round" stroke-dasharray="3.5 2.5"/>
  <!-- 后方倾斜飞旋铜钱 -->
  <g transform="translate(30,17) rotate(22)">
    <ellipse cx="0" cy="0" rx="10.2" ry="7.6" fill="url(#tcn_g2)" stroke="#2A1D12" stroke-width="1.45"/>
    <ellipse cx="0" cy="0" rx="7.6" ry="5.5" stroke="#F4D68E" stroke-width="0.8" opacity="0.7"/>
    <rect x="-2.4" y="-2.0" width="4.8" height="4.0" fill="#F8EFE0" stroke="#2A1D12" stroke-width="1.0"/>
  </g>
  <!-- 前方主铜钱 -->
  <g transform="translate(18.5,29.5) rotate(-14)">
    <ellipse cx="0" cy="0" rx="11.2" ry="9.8" fill="url(#tcn_g1)" stroke="#2A1D12" stroke-width="1.6"/>
    <ellipse cx="0" cy="0" rx="8.4" ry="7.2" stroke="#F9E3A6" stroke-width="0.95" opacity="0.8"/>
    <rect x="-2.8" y="-2.5" width="5.6" height="5.0" fill="#FAF2E2" stroke="#2A1D12" stroke-width="1.2"/>
    <path d="M0 -6.4 L0 -4.2 M0 4.2 L0 6.4 M-6.8 0 L-4.4 0 M4.4 0 L6.8 0" stroke="#5A3912" stroke-width="1.0" stroke-linecap="round"/>
  </g>
  <!-- 飞动星点 -->
  <circle cx="11.5" cy="14.2" r="1.2" fill="#C94630"/>
  <circle cx="38.2" cy="34.4" r="1.0" fill="#2A1D12" opacity="0.6"/>
</svg>`,

  view_front: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
  <defs>
    <radialGradient id="vf_c" cx="36%" cy="30%" r="68%">
      <stop offset="0%" stop-color="#F6D98B"/>
      <stop offset="48%" stop-color="#C6913E"/>
      <stop offset="85%" stop-color="#8A5E21"/>
      <stop offset="100%" stop-color="#593B12"/>
    </radialGradient>
  </defs>
  <circle cx="24" cy="24" r="20.2" fill="url(#vf_c)" stroke="#3B260C" stroke-width="1.8"/>
  <circle cx="24" cy="24" r="16.4" stroke="#FAE4A8" stroke-width="1.05" opacity="0.82"/>
  <circle cx="24" cy="24" r="14.6" stroke="#5C3D14" stroke-width="0.9" stroke-dasharray="3 2.2" opacity="0.65"/>
  <!-- 四向铸币铭文刻度 -->
  <path d="M24 8.2 L24 12.0 M24 36.0 L24 39.8 M8.2 24 L12.0 24 M36.0 24 L39.8 24" stroke="#4D310F" stroke-width="1.5" stroke-linecap="round"/>
  <!-- 方孔内正面双眼标识 -->
  <rect x="16.5" y="16.5" width="15" height="15" rx="1.2" fill="#FAF2E2" stroke="#3B260C" stroke-width="1.6"/>
  <rect x="18.2" y="18.2" width="11.6" height="11.6" stroke="#C6913E" stroke-width="0.8" opacity="0.7"/>
  <circle cx="21.4" cy="24" r="1.9" fill="#3A4F8F"/>
  <circle cx="26.6" cy="24" r="1.9" fill="#3A4F8F"/>
</svg>`,

  view_side: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
  <defs>
    <radialGradient id="vs_c" cx="36%" cy="30%" r="68%">
      <stop offset="0%" stop-color="#F6D98B"/>
      <stop offset="48%" stop-color="#C6913E"/>
      <stop offset="85%" stop-color="#8A5E21"/>
      <stop offset="100%" stop-color="#593B12"/>
    </radialGradient>
  </defs>
  <circle cx="24" cy="24" r="20.2" fill="url(#vs_c)" stroke="#3B260C" stroke-width="1.8"/>
  <circle cx="24" cy="24" r="16.4" stroke="#FAE4A8" stroke-width="1.05" opacity="0.82"/>
  <circle cx="24" cy="24" r="14.6" stroke="#5C3D14" stroke-width="0.9" stroke-dasharray="3 2.2" opacity="0.65"/>
  <path d="M24 8.2 L24 12.0 M24 36.0 L24 39.8 M8.2 24 L12.0 24 M36.0 24 L39.8 24" stroke="#4D310F" stroke-width="1.5" stroke-linecap="round"/>
  <!-- 方孔内侧面单眼+轮廓竖线 -->
  <rect x="16.5" y="16.5" width="15" height="15" rx="1.2" fill="#FAF2E2" stroke="#3B260C" stroke-width="1.6"/>
  <rect x="18.2" y="18.2" width="11.6" height="11.6" stroke="#C6913E" stroke-width="0.8" opacity="0.7"/>
  <path d="M20.2 19.6 L20.2 28.4" stroke="#3B260C" stroke-width="1.8" stroke-linecap="round"/>
  <circle cx="25.8" cy="24" r="1.9" fill="#3A4F8F"/>
</svg>`,

  view_back: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">
  <defs>
    <radialGradient id="vb_c" cx="36%" cy="30%" r="68%">
      <stop offset="0%" stop-color="#F6D98B"/>
      <stop offset="48%" stop-color="#C6913E"/>
      <stop offset="85%" stop-color="#8A5E21"/>
      <stop offset="100%" stop-color="#593B12"/>
    </radialGradient>
  </defs>
  <circle cx="24" cy="24" r="20.2" fill="url(#vb_c)" stroke="#3B260C" stroke-width="1.8"/>
  <circle cx="24" cy="24" r="16.4" stroke="#FAE4A8" stroke-width="1.05" opacity="0.82"/>
  <circle cx="24" cy="24" r="14.6" stroke="#5C3D14" stroke-width="0.9" stroke-dasharray="3 2.2" opacity="0.65"/>
  <path d="M24 8.2 L24 12.0 M24 36.0 L24 39.8 M8.2 24 L12.0 24 M36.0 24 L39.8 24" stroke="#4D310F" stroke-width="1.5" stroke-linecap="round"/>
  <!-- 方孔内背面菱纹印识 -->
  <rect x="16.5" y="16.5" width="15" height="15" rx="1.2" fill="#FAF2E2" stroke="#3B260C" stroke-width="1.6"/>
  <rect x="18.2" y="18.2" width="11.6" height="11.6" stroke="#C6913E" stroke-width="0.8" opacity="0.7"/>
  <path d="M24 19.6 L28.4 24 L24 28.4 L19.6 24 Z" fill="#8A5E21" stroke="#3B260C" stroke-width="1.1"/>
</svg>`,

  act_idle: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <defs>
    <linearGradient id="ai_red" x1="15%" y1="5%" x2="85%" y2="95%">
      <stop offset="0%" stop-color="#D8442C"/>
      <stop offset="100%" stop-color="#9E2215"/>
    </linearGradient>
  </defs>
  <!-- 淡墨底晕 -->
  <ellipse cx="32" cy="54" rx="16" ry="4" fill="#3B2E24" fill-opacity="0.16"/>
  <circle cx="32" cy="32" r="22" fill="#3B2E24" fill-opacity="0.06"/>
  <!-- 朱红剪纸安立拱手小人（锯齿发髻+阔袖袍摆） -->
  <path d="M27.5 11.5 L30.2 8.2 L32 10.6 L33.8 8.2 L36.5 11.5 C38.8 14.0 38.4 18.8 35.6 21.0 L36.2 22.8 C42.8 23.6 46.8 28.4 45.2 35.8 L40.6 36.2 L40.2 31.0 L38.6 31.2 L42.4 46.8 L36.6 47.4 L37.2 55.6 L32.8 55.6 L32.0 47.2 L31.2 55.6 L26.8 55.6 L27.4 47.4 L21.6 46.8 L25.4 31.2 L23.8 31.0 L23.4 36.2 L18.8 35.8 C17.2 28.4 21.2 23.6 27.8 22.8 L28.4 21.0 C25.6 18.8 25.2 14.0 27.5 11.5 Z" fill="url(#ai_red)"/>
  <!-- 剪纸内部镂空：胸前铜钱孔+下摆月牙云纹 -->
  <circle cx="32" cy="31.2" r="4.0" fill="#FAF2E2"/>
  <rect x="30.6" y="29.8" width="2.8" height="2.8" fill="#B52B1B"/>
  <path d="M26.2 42.4 C28.2 40.6 30.2 41.2 30.8 43.2 C28.8 43.8 27.2 43.6 26.2 42.4 Z" fill="#FAF2E2"/>
  <path d="M37.8 42.4 C35.8 40.6 33.8 41.2 33.2 43.2 C35.2 43.8 36.8 43.6 37.8 42.4 Z" fill="#FAF2E2"/>
  <path d="M30.0 16.2 C31.2 15.2 32.8 15.2 34.0 16.2" stroke="#FAF2E2" stroke-width="1.35" stroke-linecap="round"/>
  <!-- 伴随小道具：飘浮祥云一朵（待机从容） -->
  <path d="M46.5 21.5 C46.5 18.8 49.4 17.6 51.4 19.2 C53.2 17.6 56.8 18.6 56.8 21.4 C56.8 23.4 55.0 24.4 53.0 24.4 L48.8 24.4 C47.2 24.4 46.5 23.2 46.5 21.5 Z" fill="#C93A25" fill-opacity="0.78" stroke="#2B1E16" stroke-width="0.9"/>
  <path d="M49.2 21.6 C50.4 20.6 52.4 20.6 53.6 21.6" stroke="#FAF2E2" stroke-width="0.9" stroke-linecap="round"/>
  <!-- 轻微水墨毛笔勾边（粗细变化） -->
  <path d="M27.4 22.8 C21.2 23.6 17.2 28.4 18.8 35.8 M45.2 35.8 C46.8 28.4 42.8 23.6 36.2 22.8 M21.6 46.8 L25.4 31.2 M42.4 46.8 L38.6 31.2" stroke="#2A1C15" stroke-width="1.1" stroke-linecap="round" opacity="0.72"/>
</svg>`,

  act_walk: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <defs>
    <linearGradient id="aw_red" x1="15%" y1="5%" x2="85%" y2="95%">
      <stop offset="0%" stop-color="#D8442C"/>
      <stop offset="100%" stop-color="#9E2215"/>
    </linearGradient>
  </defs>
  <!-- 淡墨底晕 -->
  <ellipse cx="32" cy="56" rx="19" ry="3.8" fill="#3B2E24" fill-opacity="0.16"/>
  <!-- 朱红剪纸大步行走小人（摆臂迈步+小襟摆） -->
  <path d="M29.5 11.0 C31.8 8.4 36.4 9.0 38.2 12.2 C39.8 15.2 38.8 19.2 36.0 20.8 L35.8 22.8 C40.5 24.4 45.2 27.6 49.0 26.0 L50.4 29.8 C45.2 32.0 40.6 30.4 37.2 28.4 L36.4 39.2 L44.6 46.4 L43.2 55.4 L38.8 55.0 L39.2 48.2 L32.2 43.2 L26.0 54.8 L21.4 53.0 L28.2 40.4 L27.6 29.2 L21.4 35.8 L17.6 33.4 L25.6 24.0 C27.2 22.6 28.8 22.2 30.4 22.2 L30.6 20.4 C27.8 18.6 27.4 13.8 29.5 11.0 Z" fill="url(#aw_red)"/>
  <!-- 剪纸镂空：菱花纹+弯月纹 -->
  <path d="M32.4 27.0 L35.2 31.2 L32.4 35.4 L29.6 31.2 Z" fill="#FAF2E2"/>
  <circle cx="32.4" cy="31.2" r="1.2" fill="#B52B1B"/>
  <path d="M29.6 38.4 C31.6 37.2 33.8 37.8 34.8 39.6 C32.6 40.2 30.8 39.8 29.6 38.4 Z" fill="#FAF2E2"/>
  <!-- 小道具：手提迷你红灯笼+脚下步履虚线 -->
  <path d="M49.5 28.8 L49.5 33.2" stroke="#2B1E16" stroke-width="1.15"/>
  <ellipse cx="49.5" cy="37.2" rx="4.2" ry="5.0" fill="#D8442C" stroke="#2B1E16" stroke-width="1.05"/>
  <path d="M49.5 32.8 L49.5 41.6 M46.4 37.2 L52.6 37.2" stroke="#FAF2E2" stroke-width="0.85"/>
  <path d="M48.2 42.6 L47.6 45.6 M50.8 42.6 L51.4 45.6" stroke="#C93824" stroke-width="1.0" stroke-linecap="round"/>
  <path d="M12.5 55.2 C16.0 54.4 19.0 54.8 21.2 55.6 M27.5 56.6 C31.2 56.0 34.8 56.2 38.2 56.8" stroke="#3B2E24" stroke-width="1.1" stroke-linecap="round" stroke-dasharray="3 2.2" opacity="0.65"/>
  <!-- 墨线微勾 -->
  <path d="M25.6 24.0 L17.6 33.4 M36.4 39.2 L44.6 46.4" stroke="#2A1C15" stroke-width="1.1" stroke-linecap="round" opacity="0.72"/>
</svg>`,

  act_run: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <defs>
    <linearGradient id="ar_red" x1="10%" y1="10%" x2="90%" y2="90%">
      <stop offset="0%" stop-color="#DA462E"/>
      <stop offset="100%" stop-color="#9A2014"/>
    </linearGradient>
  </defs>
  <!-- 淡墨底晕 -->
  <ellipse cx="34" cy="54" rx="22" ry="4" fill="#3B2E24" fill-opacity="0.15"/>
  <!-- 朱红剪纸前倾疾跑小人（飘带腰襟+屈膝冲刺） -->
  <path d="M38.2 10.6 C41.2 9.4 44.8 11.4 45.4 14.8 C46.0 18.2 43.4 21.2 40.2 21.6 L39.0 23.6 C43.4 25.0 46.8 24.2 51.6 21.8 L53.4 25.6 C47.6 29.0 43.0 29.6 38.6 28.6 L35.0 37.6 L46.2 41.2 L43.4 53.0 L38.6 51.6 L40.4 44.2 L31.2 41.4 L21.4 49.4 L17.6 45.6 L27.6 36.8 L30.8 28.4 L23.6 31.8 L18.6 26.8 L21.8 23.6 L25.2 26.8 L32.2 22.8 C34.0 21.8 35.6 21.6 37.0 21.8 L37.8 20.0 C35.6 17.8 35.4 12.2 38.2 10.6 Z" fill="url(#ar_red)"/>
  <!-- 剪纸镂空：胸前涡云纹+铜钱小孔 -->
  <path d="M33.2 29.8 C34.8 27.6 38.2 28.4 37.6 31.2 C37.0 33.4 34.4 33.6 33.6 32.0" stroke="#FAF2E2" stroke-width="1.7" stroke-linecap="round"/>
  <circle cx="32.4" cy="36.6" r="2.1" fill="#FAF2E2"/>
  <!-- 跑步专属道具：身后三团卷曲尘土与飞墨疾风线 -->
  <path d="M9.0 49.2 C7.8 46.4 10.4 43.6 13.4 44.8 C14.6 42.4 18.4 42.8 19.0 45.8 C21.2 46.4 21.2 49.8 18.6 50.6 L11.2 50.6 C9.8 50.6 9.2 50.0 9.0 49.2 Z" fill="#C93A25" fill-opacity="0.72" stroke="#2B1E16" stroke-width="0.95"/>
  <path d="M11.8 47.6 C13.2 46.4 15.2 46.4 16.4 47.6" stroke="#FAF2E2" stroke-width="0.95" stroke-linecap="round"/>
  <circle cx="11.0" cy="39.2" r="2.4" fill="#C93A25" fill-opacity="0.58"/>
  <path d="M7.5 32.0 L18.0 31.2 M10.5 36.0 L19.5 35.4" stroke="#2A1C15" stroke-width="1.35" stroke-linecap="round" stroke-dasharray="6 2.5"/>
  <!-- 墨线微勾 -->
  <path d="M35.0 37.6 L46.2 41.2 M27.6 36.8 L17.6 45.6" stroke="#2A1C15" stroke-width="1.15" stroke-linecap="round" opacity="0.72"/>
</svg>`,

  act_jump: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <defs>
    <linearGradient id="aj_red" x1="15%" y1="5%" x2="85%" y2="95%">
      <stop offset="0%" stop-color="#DC4830"/>
      <stop offset="100%" stop-color="#9C2115"/>
    </linearGradient>
  </defs>
  <!-- 淡墨高空投影 -->
  <ellipse cx="32" cy="56.5" rx="15" ry="3.2" fill="#3B2E24" fill-opacity="0.14"/>
  <!-- 朱红剪纸腾空跃起小人（双臂高举、双腿屈跃、衣袂飞扬） -->
  <path d="M27.8 10.0 L30.4 7.4 L32 9.4 L33.6 7.4 L36.2 10.0 C38.6 12.6 38.0 17.2 35.2 19.2 L35.6 21.0 C40.4 20.2 45.8 16.8 49.4 12.0 L52.6 15.0 C48.2 21.4 42.6 25.0 37.2 26.4 L38.4 35.8 L48.2 39.2 L45.6 44.4 L36.0 40.4 L32.0 37.6 L28.0 40.4 L18.4 44.4 L15.8 39.2 L25.6 35.8 L26.8 26.4 C21.4 25.0 15.8 21.4 11.4 15.0 L14.6 12.0 C18.2 16.8 23.6 20.2 28.4 21.0 L28.8 19.2 C26.0 17.2 25.4 12.6 27.8 10.0 Z" fill="url(#aj_red)"/>
  <!-- 剪纸镂空：胸口铜钱+双肩月牙 -->
  <circle cx="32" cy="28.8" r="4.2" fill="#FAF2E2"/>
  <rect x="30.6" y="27.4" width="2.8" height="2.8" fill="#B52B1B"/>
  <path d="M22.2 23.6 C24.0 22.8 25.6 23.6 26.2 25.2" stroke="#FAF2E2" stroke-width="1.3" stroke-linecap="round"/>
  <path d="M41.8 23.6 C40.0 22.8 38.4 23.6 37.8 25.2" stroke="#FAF2E2" stroke-width="1.3" stroke-linecap="round"/>
  <!-- 跳跃专属动势：脚下双层腾空弹跃弧+四芒剪纸星花 -->
  <path d="M19.5 49.5 C25.2 45.8 38.8 45.8 44.5 49.5" stroke="#C93A25" stroke-width="1.8" stroke-linecap="round"/>
  <path d="M23.5 53.2 C27.8 50.6 36.2 50.6 40.5 53.2" stroke="#2B1E16" stroke-width="1.2" stroke-linecap="round" stroke-dasharray="4 2.2" opacity="0.72"/>
  <path d="M13.5 28.0 L15.2 25.5 L16.9 28.0 L19.4 29.7 L16.9 31.4 L15.2 33.9 L13.5 31.4 L11.0 29.7 Z" fill="#D49B38" stroke="#2A1C15" stroke-width="0.75"/>
  <path d="M48.5 28.0 L50.2 25.5 L51.9 28.0 L54.4 29.7 L51.9 31.4 L50.2 33.9 L48.5 31.4 L46.0 29.7 Z" fill="#D49B38" stroke="#2A1C15" stroke-width="0.75"/>
</svg>`,

  act_wave: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <defs>
    <linearGradient id="av_red" x1="15%" y1="5%" x2="85%" y2="95%">
      <stop offset="0%" stop-color="#D8442C"/>
      <stop offset="100%" stop-color="#9E2215"/>
    </linearGradient>
  </defs>
  <!-- 淡墨底晕 -->
  <ellipse cx="29" cy="55" rx="16" ry="3.8" fill="#3B2E24" fill-opacity="0.16"/>
  <!-- 朱红剪纸挥手小人（左叉腰、右臂高举招手） -->
  <path d="M24.5 11.4 C27.2 8.8 31.8 9.2 33.8 12.2 C35.6 15.0 34.8 19.2 32.0 21.0 L32.2 22.8 C36.8 22.6 41.6 19.6 46.2 13.6 L49.6 16.4 C44.6 23.2 39.8 27.4 34.6 28.4 L37.2 46.0 L32.2 46.4 L33.0 55.2 L28.4 55.2 L27.6 46.6 L26.2 55.2 L21.6 55.2 L22.6 46.2 L17.8 45.6 L21.2 31.6 L15.4 33.8 C13.2 30.8 14.0 26.2 18.8 23.8 C21.2 22.6 23.8 22.4 25.8 22.6 L26.0 20.8 C23.0 18.8 22.4 13.8 24.5 11.4 Z" fill="url(#av_red)"/>
  <!-- 剪纸镂空：叉腰空隙+胸前梅花菱格+裙摆锯齿 -->
  <path d="M18.2 29.8 C17.8 27.8 19.6 26.4 21.6 26.8 L20.8 30.2 Z" fill="#FAF2E2"/>
  <path d="M27.6 29.0 L30.6 32.6 L27.6 36.2 L24.6 32.6 Z" fill="#FAF2E2"/>
  <circle cx="27.6" cy="32.6" r="1.2" fill="#B52B1B"/>
  <path d="M22.2 41.8 L24.6 39.8 L27.0 41.8 L29.4 39.8 L31.8 41.8" stroke="#FAF2E2" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>
  <!-- 挥手专属动势：招手三道律动弧线+飞舞小柳叶 -->
  <path d="M44.2 8.2 C49.0 9.6 52.8 13.4 54.0 18.4" stroke="#C93A25" stroke-width="1.8" stroke-linecap="round"/>
  <path d="M47.8 6.8 C52.8 8.8 56.2 13.0 57.2 18.2" stroke="#2B1E16" stroke-width="1.2" stroke-linecap="round" stroke-dasharray="4 2.2"/>
  <path d="M48.5 23.8 C51.4 22.0 54.6 22.4 55.6 24.8 C53.0 26.4 50.0 26.0 48.5 23.8 Z" fill="#5B8266" stroke="#2A1C15" stroke-width="0.9"/>
  <!-- 墨线微勾 -->
  <path d="M34.6 28.4 L37.2 46.0 M17.8 45.6 L21.2 31.6" stroke="#2A1C15" stroke-width="1.1" stroke-linecap="round" opacity="0.72"/>
</svg>`,

  act_dance: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <defs>
    <linearGradient id="ad_red" x1="15%" y1="5%" x2="85%" y2="95%">
      <stop offset="0%" stop-color="#DA462E"/>
      <stop offset="100%" stop-color="#9A2014"/>
    </linearGradient>
    <linearGradient id="ad_rib" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#E6B24E"/>
      <stop offset="55%" stop-color="#D44830"/>
      <stop offset="100%" stop-color="#9E2416"/>
    </linearGradient>
  </defs>
  <!-- 淡墨底晕 -->
  <ellipse cx="32" cy="55.5" rx="18" ry="3.8" fill="#3B2E24" fill-opacity="0.15"/>
  <!-- 跳舞专属道具：身后飞舞的长绸飘带（朱红描金） -->
  <path d="M8.5 21.0 C12.5 11.2 24.5 9.0 34.0 14.8 C44.5 21.2 53.5 16.4 56.2 24.0 C58.6 30.8 50.8 36.2 43.2 33.4" stroke="url(#ad_rib)" stroke-width="3.8" stroke-linecap="round" fill="none"/>
  <path d="M8.5 21.0 C12.5 11.2 24.5 9.0 34.0 14.8 C44.5 21.2 53.5 16.4 56.2 24.0" stroke="#2A1C15" stroke-width="0.95" stroke-linecap="round" stroke-dasharray="10 3 5" opacity="0.7"/>
  <!-- 朱红剪纸S形舞姿小人（单足点地、水袖舒展） -->
  <path d="M27.6 13.0 C30.4 10.4 34.8 11.0 36.6 14.2 C38.2 17.0 37.2 20.8 34.4 22.4 L34.0 24.2 C39.4 25.0 43.8 22.8 48.2 18.6 L50.6 22.0 C45.2 27.6 39.8 29.6 35.2 29.4 L38.6 43.8 L34.0 44.6 L41.4 52.8 L38.0 55.4 L30.6 46.8 L26.4 55.6 L22.2 53.8 L26.2 44.6 L21.4 43.4 L25.6 30.4 C20.8 30.8 16.4 29.4 12.2 24.8 L15.2 21.8 C19.0 25.6 22.6 26.2 26.8 25.0 L27.6 23.0 C25.2 20.8 25.2 15.6 27.6 13.0 Z" fill="url(#ad_red)"/>
  <!-- 剪纸镂空：云纹+铜钱腰扣+裙摆花瓣孔 -->
  <path d="M29.4 31.6 C31.0 29.4 34.2 30.0 33.8 32.8 C33.4 35.0 30.6 35.4 29.8 33.6" stroke="#FAF2E2" stroke-width="1.65" stroke-linecap="round"/>
  <circle cx="27.4" cy="39.8" r="2.0" fill="#FAF2E2"/>
  <circle cx="33.4" cy="39.8" r="2.0" fill="#FAF2E2"/>
  <!-- 飘带尾端流苏 -->
  <path d="M43.2 33.4 C46.8 36.2 49.6 40.4 48.6 44.8" stroke="#D44830" stroke-width="2.2" stroke-linecap="round"/>
  <circle cx="53.6" cy="14.2" r="1.2" fill="#D49B38"/>
</svg>`,

  act_wobble: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <defs>
    <linearGradient id="ab_red" x1="15%" y1="5%" x2="85%" y2="95%">
      <stop offset="0%" stop-color="#D8442C"/>
      <stop offset="100%" stop-color="#9E2215"/>
    </linearGradient>
  </defs>
  <!-- 淡墨底晕 -->
  <ellipse cx="32" cy="55.5" rx="18" ry="3.8" fill="#3B2E24" fill-opacity="0.16"/>
  <!-- 朱红剪纸左右摇摆小人（身躯微倾、双臂张开保持平衡） -->
  <g transform="rotate(-8 32 42)">
    <path d="M27.6 11.4 L30.2 8.6 L32 10.6 L33.8 8.6 L36.4 11.4 C38.8 14.0 38.2 18.6 35.4 20.6 L35.8 22.4 C41.6 22.4 46.8 24.4 51.4 27.6 L49.4 31.4 C44.8 28.6 40.6 27.6 36.8 27.8 L39.2 45.4 L34.6 46.0 L35.8 54.8 L31.2 54.8 L30.4 46.4 L28.8 54.8 L24.2 54.8 L25.6 45.8 L21.0 45.0 L24.6 28.0 C20.8 27.8 16.6 29.2 12.2 32.0 L10.2 28.2 C14.8 24.8 20.2 22.6 26.0 22.4 L26.4 20.6 C23.6 18.6 23.0 14.0 27.6 11.4 Z" fill="url(#ab_red)"/>
    <!-- 剪纸镂空：波浪摇摆纹+铜钱圆孔 -->
    <path d="M26.8 31.2 C28.6 29.4 30.4 33.0 32.2 31.2 C34.0 29.4 35.6 33.0 37.2 31.2" stroke="#FAF2E2" stroke-width="1.65" stroke-linecap="round"/>
    <circle cx="31.2" cy="39.2" r="3.4" fill="#FAF2E2"/>
    <rect x="30.0" y="38.0" width="2.4" height="2.4" fill="#B52B1B"/>
  </g>
  <!-- 晃一晃专属动势：左右不对称双层晃动弧线与振颤墨点 -->
  <path d="M12.4 18.2 C8.2 23.8 7.8 32.6 11.4 39.2" stroke="#C93A25" stroke-width="1.85" stroke-linecap="round"/>
  <path d="M8.0 21.8 C5.4 26.2 5.4 32.2 7.8 36.8" stroke="#2A1C15" stroke-width="1.2" stroke-linecap="round" stroke-dasharray="3.5 2.2"/>
  <path d="M51.8 17.8 C56.2 23.4 56.6 32.2 53.0 38.8" stroke="#C93A25" stroke-width="1.85" stroke-linecap="round"/>
  <path d="M56.2 21.4 C58.8 25.8 58.8 31.8 56.4 36.4" stroke="#2A1C15" stroke-width="1.2" stroke-linecap="round" stroke-dasharray="3.5 2.2"/>
  <path d="M21.0 57.2 C27.8 59.2 36.2 59.2 43.0 57.2" stroke="#8C4A28" stroke-width="1.25" stroke-linecap="round" stroke-dasharray="4 2.5"/>
</svg>`
});
