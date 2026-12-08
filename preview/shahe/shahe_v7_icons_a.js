window.SHAHE_ICONS = Object.assign(window.SHAHE_ICONS || {}, {
  // 1. 身体：低多边形粉色小人（左上受光刻面 + 毛笔变粗细轮廓 + 飞白）
  tab_body: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="tb-lit" x1="12%" y1="8%" x2="88%" y2="92%">
        <stop offset="0%" stop-color="#F9B0C4"/>
        <stop offset="100%" stop-color="#F28CA6"/>
      </linearGradient>
      <linearGradient id="tb-shd" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#E46B8E"/>
        <stop offset="100%" stop-color="#C9416B"/>
      </linearGradient>
    </defs>
    <!-- 刻面躯干与头部（左上亮面 / 右下暗面） -->
    <polygon points="24,10 32,7 32,25 23,23 22,15" fill="url(#tb-lit)"/>
    <polygon points="32,7 40,10 42,15 41,23 32,25" fill="url(#tb-shd)"/>
    <polygon points="25,24 32,25 32,30 24,29" fill="#F28CA6"/>
    <polygon points="32,25 39,24 40,29 32,30" fill="#D94F78"/>
    <!-- 胸肩与手臂刻面 -->
    <polygon points="15,33 24,29 32,30 32,56 19,56 17,42" fill="url(#tb-lit)"/>
    <polygon points="32,30 40,29 49,33 47,42 45,56 32,56" fill="url(#tb-shd)"/>
    <polygon points="10,55 15,33 20,38 17,56" fill="#F59AB2"/>
    <polygon points="49,33 54,55 47,56 44,38" fill="#CF456F"/>
    <!-- 刻面折线微高光 -->
    <path d="M32 8 L32 55 M16 34 L32 38 L48 34" stroke="#FFD2DF" stroke-width="1" stroke-opacity="0.55"/>
    <!-- 小人标志圆眼（白眼白 + 蓝灰瞳孔） -->
    <circle cx="27.5" cy="17" r="3.7" fill="#FFFFFF"/>
    <circle cx="36.5" cy="17" r="3.7" fill="#FFFFFF"/>
    <circle cx="27.8" cy="17" r="2.0" fill="#39558B"/>
    <circle cx="36.2" cy="17" r="2.0" fill="#39558B"/>
    <!-- 毛笔墨线轮廓（起笔顿挫 + 飞白断笔） -->
    <path d="M23 24 L21.5 15 L24.5 9.5 L32 6.8 L39.5 9.5 L42.5 15 L41 24 L40 28.5 L49.5 32.5 L54.5 55 L46.5 56 L44.5 41 L44 56 L20 56 L19.5 41 L17.5 56 L9.5 55 L14.5 32.5 L24 28.5 Z" stroke="#1E130C" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M24.5 9.5 L32 6.8 L39.5 9.5" stroke="#1E130C" stroke-width="4" stroke-linecap="round"/>
    <!-- 飞白笔触 -->
    <path d="M47 34 L51 45" stroke="#FAF2E0" stroke-width="1.2" stroke-dasharray="3 3" stroke-linecap="round" opacity="0.75"/>
    <!-- 极小红印章（全套点缀之一） -->
    <rect x="49" y="8" width="8" height="8" rx="1" fill="#C43022" stroke="#7A180E" stroke-width="0.9"/>
    <path d="M51 11 H55 M53 10 V14 M51.5 14 H54.5" stroke="#FFF4DC" stroke-width="1.1" stroke-linecap="round"/>
  </svg>`,

  // 2. 眼睛：厚实刻面杏眼 + 蓝灰瞳孔 + 书法顿挫眼线
  tab_eyes: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="te-iris" x1="15%" y1="10%" x2="85%" y2="90%">
        <stop offset="0%" stop-color="#6B8CC4"/>
        <stop offset="55%" stop-color="#39558B"/>
        <stop offset="100%" stop-color="#21345C"/>
      </linearGradient>
    </defs>
    <!-- 眼白刻面（左上亮白，右下暖灰） -->
    <polygon points="7,34 18,21 32,18 32,46 18,45" fill="#FFFDF8"/>
    <polygon points="32,18 46,21 57,34 46,45 32,46" fill="#EBE1D0"/>
    <!-- 刻面虹膜（八边形分面） -->
    <polygon points="32,20 40,24 43,32 40,40 32,44 24,40 21,32 24,24" fill="url(#te-iris)"/>
    <polygon points="24,24 32,20 32,32 21,32" fill="#7D9FD6" fill-opacity="0.55"/>
    <!-- 瞳孔多边形与高光刻面 -->
    <polygon points="32,26 37,29 37,35 32,38 27,35 27,29" fill="#182238"/>
    <polygon points="25,25 30,24 29,29 25,29" fill="#FFFFFF"/>
    <polygon points="36,36 39,35 38,38" fill="#D8E8FF"/>
    <!-- 毛笔粗细变化上眼睑与睫毛挑笔 -->
    <path d="M6 34 L17 20.5 L32 17.5 L47 20.5 L58 33.5" stroke="#1E130C" stroke-width="4.2" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M8 34.5 L19 45 L32 46.5 L46 44.5 L56.5 34" stroke="#1E130C" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
    <!-- 书法眼尾挑锋与两根睫毛 -->
    <path d="M47 20.5 L54 15.5 M52 24.5 L59 22" stroke="#1E130C" stroke-width="2.8" stroke-linecap="round"/>
    <!-- 飞白 -->
    <path d="M22 19 L34 17.5" stroke="#FAF2E0" stroke-width="1.1" stroke-dasharray="4 4" stroke-linecap="round" opacity="0.72"/>
  </svg>`,

  // 3. 头发：清晰的刻面短发轮廓 + 旁边独立的小木梳（彻底告别黑块）
  tab_hair: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="th-lit" x1="10%" y1="10%" x2="90%" y2="90%">
        <stop offset="0%" stop-color="#6B4C38"/>
        <stop offset="100%" stop-color="#4A3224"/>
      </linearGradient>
      <linearGradient id="th-shd" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#3C261B"/>
        <stop offset="100%" stop-color="#23150E"/>
      </linearGradient>
      <linearGradient id="th-comb" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#F0CA82"/>
        <stop offset="100%" stop-color="#B98234"/>
      </linearGradient>
    </defs>
    <!-- 清晰短发刻面：顶冠 + 额前分缕刘海 + 两侧鬓角（留出清晰脸部空缺） -->
    <polygon points="9,24 14,12 26,8 27,21 17,27" fill="url(#th-lit)"/>
    <polygon points="26,8 39,10 46,19 37,24 27,21" fill="#5B3F2E"/>
    <polygon points="9,24 17,27 16,38 11,43 7,35" fill="url(#th-shd)"/>
    <polygon points="37,24 46,19 48,31 43,39 39,31" fill="url(#th-shd)"/>
    <!-- 额前清晰锯齿刘海刻面 -->
    <polygon points="17,27 23,20 27,28 21,31" fill="#4A3224"/>
    <polygon points="23,20 32,20 33,29 27,28" fill="#634532"/>
    <polygon points="32,20 39,23 39,30 33,29" fill="#3A251A"/>
    <!-- 顶面发丝反光棱线 -->
    <path d="M15 16 L26 12 L38 14" stroke="#A67E62" stroke-width="1.6" stroke-linecap="round"/>
    <!-- 短发毛笔外轮廓 -->
    <path d="M11 43 L7 35 L9 23.5 L14.5 12 L26 8 L39.5 10 L46.5 19 L48 31 L43 39 L39 30 L33 29 L27 28 L21 31 L16.5 28 L16 38 Z" stroke="#1E130C" stroke-width="3.0" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M14.5 12 L26 8 L39.5 10" stroke="#1E130C" stroke-width="3.8" stroke-linecap="round"/>
    <path d="M19 10 L29 8.5" stroke="#FAF2E0" stroke-width="1.1" stroke-dasharray="3 3" opacity="0.72"/>
    <!-- 独立小木梳（位于右下角，与头发拉开明显间距） -->
    <g transform="translate(2 1)">
      <!-- 梳背刻面 -->
      <polygon points="32,48 54,37 57,42 35,53" fill="url(#th-comb)"/>
      <polygon points="32,48 54,37 55.5,39.5 33.5,50.5" fill="#F8DDA2"/>
      <!-- 5 根清晰梳齿 -->
      <path d="M36 52 L39 58 M41 49.5 L44 55.5 M46 47 L49 53 M51 44.5 L54 50.5 M55 42.5 L58 48.5" stroke="#1E130C" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M36 52 L38.6 57.2 M41 49.5 L43.6 54.7 M46 47 L48.6 52.2 M51 44.5 L53.6 49.7" stroke="#D8A450" stroke-width="1.1" stroke-linecap="round"/>
      <!-- 梳背墨线轮廓 -->
      <polygon points="32,48 54,37 57,42 35,53" stroke="#1E130C" stroke-width="2.6" stroke-linejoin="round"/>
    </g>
  </svg>`,

  // 4. 帽子：陶土红褐刻面棒球帽
  tab_hat: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="tht-lit" x1="12%" y1="10%" x2="88%" y2="90%">
        <stop offset="0%" stop-color="#E58858"/>
        <stop offset="100%" stop-color="#C45A32"/>
      </linearGradient>
      <linearGradient id="tht-shd" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#A84322"/>
        <stop offset="100%" stop-color="#762A14"/>
      </linearGradient>
    </defs>
    <!-- 帽顶纽扣 -->
    <polygon points="27,13 32,11 36,14 31,17" fill="#E8B958" stroke="#1E130C" stroke-width="2.2" stroke-linejoin="round"/>
    <!-- 帽冠三块刻面 -->
    <polygon points="10,41 13,25 22,17 31,16 26,41" fill="url(#tht-lit)"/>
    <polygon points="31,16 42,19 48,29 48,40 26,41" fill="#C45A32"/>
    <polygon points="42,19 48,29 50,41 43,41" fill="url(#tht-shd)"/>
    <!-- 帽檐厚实刻面 -->
    <polygon points="24,41 48,39 58,45 48,50 26,48" fill="#8C3318"/>
    <polygon points="24,41 48,39 54,43 32,45" fill="#B64A26"/>
    <!-- 帽缝折线 -->
    <path d="M31 16 L26 41 M13 39 L48 39" stroke="#F6C39A" stroke-width="1.3" stroke-opacity="0.65"/>
    <!-- 毛笔外轮廓 -->
    <path d="M10 41 L13 25 L22 17 L31 16 L42 19 L48 29 L49 39.5 L58 45 L48 50 L26 48 L22 44 L10 43 Z" stroke="#1E130C" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M13 25 L22 17 L31 16 L42 19" stroke="#1E130C" stroke-width="3.8" stroke-linecap="round"/>
    <path d="M18 20 L27 16.8" stroke="#FAF2E0" stroke-width="1.1" stroke-dasharray="3 3" opacity="0.72"/>
  </svg>`,

  // 5. 眼镜：八角切面复古圆框眼镜 + 青瓷玻璃刻面反光
  tab_glasses: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="tg-lens" x1="10%" y1="10%" x2="90%" y2="90%">
        <stop offset="0%" stop-color="#F2FAF6"/>
        <stop offset="55%" stop-color="#CBE4DE"/>
        <stop offset="100%" stop-color="#96BEB8"/>
      </linearGradient>
    </defs>
    <!-- 镜腿 -->
    <path d="M9 31 L14 19 L21 16 M55 31 L50 19 L43 16" stroke="#1E130C" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- 左镜片刻面 -->
    <polygon points="12,28 20,25 27,29 28,38 22,45 14,45 9,38" fill="url(#tg-lens)"/>
    <polygon points="12,28 20,25 23,31 12,38" fill="#FFFFFF" fill-opacity="0.62"/>
    <!-- 右镜片刻面 -->
    <polygon points="37,29 44,25 52,28 55,38 50,45 42,45 36,38" fill="url(#tg-lens)"/>
    <polygon points="37,29 44,25 47,31 37,38" fill="#FFFFFF" fill-opacity="0.62"/>
    <!-- 鼻梁金铜小桥 -->
    <path d="M27 33 L32 30.5 L37 33" stroke="#C98F2E" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- 镜框毛笔墨线 -->
    <polygon points="12,28 20,25 27,29 28,38 22,45 14,45 9,38" stroke="#1E130C" stroke-width="3.4" stroke-linejoin="round"/>
    <polygon points="37,29 44,25 52,28 55,38 50,45 42,45 36,38" stroke="#1E130C" stroke-width="3.4" stroke-linejoin="round"/>
    <path d="M27 33 L32 30.5 L37 33" stroke="#1E130C" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M14 26.5 L20 25" stroke="#FAF2E0" stroke-width="1.1" stroke-dasharray="3 2" opacity="0.72"/>
  </svg>`,

  // 6. 上衣：松绿刻面连帽衫
  tab_top: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="tt-lit" x1="10%" y1="10%" x2="90%" y2="90%">
        <stop offset="0%" stop-color="#6B9E74"/>
        <stop offset="100%" stop-color="#487852"/>
      </linearGradient>
      <linearGradient id="tt-shd" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#3C6845"/>
        <stop offset="100%" stop-color="#24442B"/>
      </linearGradient>
    </defs>
    <!-- 兜帽刻面 -->
    <polygon points="22,15 26,8 38,8 42,15 32,22" fill="#5A8D63"/>
    <polygon points="26,13 32,10 38,13 32,20" fill="#233E29"/>
    <!-- 衣身左右刻面（左上受光） -->
    <polygon points="18,18 32,21 32,55 18,55" fill="url(#tt-lit)"/>
    <polygon points="32,21 46,18 46,55 32,55" fill="url(#tt-shd)"/>
    <!-- 左右袖子刻面 -->
    <polygon points="8,44 13,22 20,18 19,35 14,47" fill="#5B8F65"/>
    <polygon points="44,18 51,22 56,44 50,47 45,35" fill="#2E5436"/>
    <!-- 袋鼠口袋与抽绳 -->
    <polygon points="23,40 41,40 43,50 21,50" fill="#2F5638" stroke="#1E130C" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M29 21 L28 31 M35 21 L36 31" stroke="#F4D382" stroke-width="2.2" stroke-linecap="round"/>
    <!-- 刻面中棱 -->
    <path d="M32 22 L32 39" stroke="#96C99E" stroke-width="1.1" stroke-opacity="0.55"/>
    <!-- 毛笔墨线外轮廓 -->
    <path d="M22 15 L26 8 L38 8 L42 15 L51 21 L56 44 L49 47 L46 36 L46 55 L18 55 L18 36 L15 47 L8 44 L13 21 Z" stroke="#1E130C" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M26 8 L38 8" stroke="#1E130C" stroke-width="3.8" stroke-linecap="round"/>
    <path d="M11 32 L13 23" stroke="#FAF2E0" stroke-width="1.1" stroke-dasharray="3 3" opacity="0.7"/>
  </svg>`,

  // 7. 外套：驼金刻面长风衣
  tab_coat: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="tc-lit" x1="10%" y1="10%" x2="90%" y2="90%">
        <stop offset="0%" stop-color="#E8C384"/>
        <stop offset="100%" stop-color="#C8964E"/>
      </linearGradient>
      <linearGradient id="tc-shd" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#B6823C"/>
        <stop offset="100%" stop-color="#845822"/>
      </linearGradient>
    </defs>
    <!-- 内领深色三角 -->
    <polygon points="24,10 32,26 40,10" fill="#4A2E1B"/>
    <!-- 衣身左右刻面 -->
    <polygon points="18,15 24,10 32,26 32,56 17,56" fill="url(#tc-lit)"/>
    <polygon points="40,10 46,15 47,56 32,56 32,26" fill="url(#tc-shd)"/>
    <!-- 袖子刻面 -->
    <polygon points="9,44 13,18 19,15 18,35 14,47" fill="#DAB06C"/>
    <polygon points="45,15 51,18 55,44 50,47 46,35" fill="#9A6A2C"/>
    <!-- 大翻领刻面 -->
    <polygon points="24,10 19,21 28,27" fill="#F2D49B" stroke="#1E130C" stroke-width="1.8" stroke-linejoin="round"/>
    <polygon points="40,10 45,21 36,27" fill="#C9964E" stroke="#1E130C" stroke-width="1.8" stroke-linejoin="round"/>
    <!-- 腰带与黄铜扣 -->
    <polygon points="18,35 46,35 46,40 18,40" fill="#7D501E" stroke="#1E130C" stroke-width="1.8"/>
    <rect x="29" y="34" width="6" height="7" fill="#F2CD6B" stroke="#1E130C" stroke-width="1.6"/>
    <!-- 纽扣 -->
    <circle cx="26" cy="46" r="1.8" fill="#2A180C"/>
    <circle cx="38" cy="46" r="1.8" fill="#2A180C"/>
    <!-- 毛笔外轮廓 -->
    <path d="M24 10 L13 18 L9 44 L15 47 L17.5 38 L17 56 L47 56 L46.5 38 L49 47 L55 44 L51 18 L40 10 Z" stroke="#1E130C" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M18 56 L32 56 L46 56" stroke="#1E130C" stroke-width="3.6" stroke-linecap="round"/>
    <path d="M51 26 L53.5 37" stroke="#FAF2E0" stroke-width="1.1" stroke-dasharray="3 3" opacity="0.7"/>
  </svg>`,

  // 8. 裤子：靛蓝刻面牛仔裤
  tab_pants: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="tp-lit" x1="10%" y1="10%" x2="90%" y2="90%">
        <stop offset="0%" stop-color="#6A94C4"/>
        <stop offset="100%" stop-color="#446E9E"/>
      </linearGradient>
      <linearGradient id="tp-shd" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#3A5F8C"/>
        <stop offset="100%" stop-color="#223D60"/>
      </linearGradient>
    </defs>
    <!-- 左腿与右腿刻面 -->
    <polygon points="17,10 32,10 32,27 28,55 15,55" fill="url(#tp-lit)"/>
    <polygon points="32,10 47,10 49,55 36,55 32,27" fill="url(#tp-shd)"/>
    <!-- 膝盖折面高光 -->
    <polygon points="18,29 29,29 27,41 17,41" fill="#7CA6D4" fill-opacity="0.45"/>
    <!-- 腰头与金色明线 -->
    <polygon points="17,10 47,10 47,16 17,16" fill="#2A486E"/>
    <path d="M18 16 H46 M32 16 V26 M19 20 L24 23 M45 20 L40 23" stroke="#EBC368" stroke-width="1.7" stroke-linecap="round"/>
    <!-- 裤脚翻边 -->
    <polygon points="15,50 28,50 28,55 15,55" fill="#89B0D8"/>
    <polygon points="36,50 49,50 49,55 36,55" fill="#5A82AE"/>
    <!-- 毛笔墨线外轮廓 -->
    <path d="M17 10 H47 L49 55 H36 L32 28 L28 55 H15 Z" stroke="#1E130C" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M17 10 H47" stroke="#1E130C" stroke-width="3.8" stroke-linecap="round"/>
    <path d="M47.5 28 L48.5 42" stroke="#FAF2E0" stroke-width="1.1" stroke-dasharray="3 3" opacity="0.72"/>
  </svg>`,

  // 9. 鞋子：朱陶红刻面运动鞋
  tab_shoes: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="ts-lit" x1="10%" y1="10%" x2="90%" y2="90%">
        <stop offset="0%" stop-color="#E67452"/>
        <stop offset="100%" stop-color="#C4482A"/>
      </linearGradient>
      <linearGradient id="ts-shd" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#A8361E"/>
        <stop offset="100%" stop-color="#762010"/>
      </linearGradient>
    </defs>
    <!-- 鞋帮刻面 -->
    <polygon points="11,22 24,18 35,31 28,43 10,43" fill="url(#ts-lit)"/>
    <polygon points="28,43 35,31 48,35 55,43" fill="url(#ts-shd)"/>
    <!-- 米白鞋头刻面 -->
    <polygon points="44,35 54,39 55,44 43,44" fill="#FBF3E2"/>
    <!-- 厚实鞋底刻面 -->
    <polygon points="9,43 56,43 55,50 10,50" fill="#F5E8CE"/>
    <polygon points="10,47 55,47 55,50 10,50" fill="#D5BE98"/>
    <!-- 鞋带斜线 -->
    <path d="M27 24 L33 26 M31 28 L37 30 M35 32 L41 34" stroke="#FFF8E8" stroke-width="2.2" stroke-linecap="round"/>
    <!-- 毛笔外轮廓 -->
    <path d="M11 22 L24 18 L36 31 L50 35 L56 42 L55 50 L10 50 L9 43 Z" stroke="#1E130C" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M10 43 H55" stroke="#1E130C" stroke-width="2.2"/>
    <path d="M18 49.5 H44" stroke="#FAF2E0" stroke-width="1.1" stroke-dasharray="4 3" opacity="0.72"/>
  </svg>`,

  // 10. 配饰：青瓷玉璧 + 小人粉色刻面流苏（色彩呼应）
  tab_acc: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="ta-jade" x1="12%" y1="10%" x2="88%" y2="90%">
        <stop offset="0%" stop-color="#CBEAD6"/>
        <stop offset="55%" stop-color="#89BEA0"/>
        <stop offset="100%" stop-color="#53856A"/>
      </linearGradient>
    </defs>
    <!-- 顶部红绳金珠 -->
    <path d="M32 6 V13" stroke="#1E130C" stroke-width="3" stroke-linecap="round"/>
    <polygon points="28,11 32,8 36,11 32,15" fill="#F2C85B" stroke="#1E130C" stroke-width="2" stroke-linejoin="round"/>
    <!-- 八角刻面玉璧 -->
    <polygon points="32,14 43,19 46,30 41,40 32,44 23,40 18,30 21,19" fill="url(#ta-jade)"/>
    <polygon points="21,19 32,14 32,24 23,28" fill="#E6F7EC" fill-opacity="0.62"/>
    <polygon points="32,24 37,27 37,33 32,36 27,33 27,27" fill="#FAF2E0" stroke="#1E130C" stroke-width="2.2" stroke-linejoin="round"/>
    <!-- 粉色刻面丝绸流苏（呼应粉色小人） -->
    <polygon points="27,44 37,44 35,48 29,48" fill="#EBBF52" stroke="#1E130C" stroke-width="1.8"/>
    <polygon points="28,48 32,48 32,59 24,58" fill="#F28CA6"/>
    <polygon points="32,48 36,48 40,58 32,59" fill="#D94F78"/>
    <!-- 毛笔外轮廓 -->
    <polygon points="32,14 43,19 46,30 41,40 32,44 23,40 18,30 21,19" stroke="#1E130C" stroke-width="3.2" stroke-linejoin="round"/>
    <path d="M28 48 L24 58 L32 59 L40 58 L36 48" stroke="#1E130C" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M32 49 V58" stroke="#1E130C" stroke-width="1.6"/>
    <path d="M22 18 L30 14.5" stroke="#FAF2E0" stroke-width="1.1" stroke-dasharray="3 2" opacity="0.75"/>
  </svg>`,

  // 11. 颜色：刻面木质调色盘（含小人粉色颜料块）+ 画笔
  tab_color: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="tcl-wood" x1="10%" y1="10%" x2="90%" y2="90%">
        <stop offset="0%" stop-color="#F2D7A4"/>
        <stop offset="55%" stop-color="#D7AB6A"/>
        <stop offset="100%" stop-color="#A87A3E"/>
      </linearGradient>
    </defs>
    <!-- 多边形刻面调色板 -->
    <polygon points="10,26 19,14 35,12 49,19 52,32 43,40 46,49 32,53 16,49 9,38" fill="url(#tcl-wood)"/>
    <polygon points="10,26 19,14 35,12 31,26 15,31" fill="#F8E4BA" fill-opacity="0.58"/>
    <!-- 拇指孔 -->
    <polygon points="35,41 40,39 42,44 37,46" fill="#FAF2E0" stroke="#1E130C" stroke-width="2" stroke-linejoin="round"/>
    <!-- 五枚刻面矿彩色点（含小人粉 #F28CA6） -->
    <polygon points="16,25 22,22 24,28 18,30" fill="#D4422A" stroke="#1E130C" stroke-width="1.4"/>
    <polygon points="27,18 33,17 34,23 28,24" fill="#F28CA6" stroke="#1E130C" stroke-width="1.4"/>
    <polygon points="39,21 45,22 44,28 38,27" fill="#5F9A76" stroke="#1E130C" stroke-width="1.4"/>
    <polygon points="15,36 21,35 22,41 16,42" fill="#E8B848" stroke="#1E130C" stroke-width="1.4"/>
    <polygon points="24,43 30,42 31,48 25,49" fill="#3E6496" stroke="#1E130C" stroke-width="1.4"/>
    <!-- 外轮廓墨线 -->
    <polygon points="10,26 19,14 35,12 49,19 52,32 43,40 46,49 32,53 16,49 9,38" stroke="#1E130C" stroke-width="3.2" stroke-linejoin="round"/>
    <!-- 斜插刻面小画笔 -->
    <polygon points="35,34 54,12 58,15 39,37" fill="#6B3D20" stroke="#1E130C" stroke-width="2.4" stroke-linejoin="round"/>
    <polygon points="31,39 35,34 39,37 33,42" fill="#D94F78" stroke="#1E130C" stroke-width="2"/>
  </svg>`,

  // 12. 涂画：竹管毛笔 + 刻面朱红/粉色笔触
  tab_paint: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="tpt-shaft" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#F2D48E"/>
        <stop offset="50%" stop-color="#C9994A"/>
        <stop offset="100%" stop-color="#8A6024"/>
      </linearGradient>
    </defs>
    <!-- 底部刻面颜料彩带（朱红 + 小人粉） -->
    <polygon points="9,51 22,45 36,49 52,43 56,49 38,56 22,52 12,56" fill="#D4422A"/>
    <polygon points="22,45 36,49 38,56 22,52" fill="#F28CA6"/>
    <path d="M9 51 L22 45 L36 49 L52 43" stroke="#1E130C" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
    <!-- 斜握刻面竹管毛笔 -->
    <polygon points="27,34 50,9 56,14 33,39" fill="url(#tpt-shaft)"/>
    <polygon points="27,34 50,9 53,11.5 30,36.5" fill="#FAF0C8" fill-opacity="0.52"/>
    <!-- 笔箍（古铜） -->
    <polygon points="24,37 27,34 33,39 30,42" fill="#B57E28"/>
    <!-- 饱墨笔锋 -->
    <polygon points="15,49 24,37 30,42 21,50" fill="#231610"/>
    <polygon points="15,49 20,42 23,44" fill="#D94F78"/>
    <!-- 毛笔外轮廓 -->
    <path d="M50 9 L56 14 L30 42 L21 50 L15 49 L24 37 Z" stroke="#1E130C" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M35 25 L41 30 M42 18 L48 23" stroke="#1E130C" stroke-width="1.6"/>
    <path d="M38 22 L47 12" stroke="#FAF2E0" stroke-width="1.1" stroke-dasharray="3 3" opacity="0.72"/>
  </svg>`
});
