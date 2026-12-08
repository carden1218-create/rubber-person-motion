window.SHAHE_ICONS = Object.assign(window.SHAHE_ICONS || {}, {
  // 1. 帽衫（松绿刻面连帽衫，左上受光 + 毛笔变粗细墨线）
  item_hoodie: `<svg viewBox="0 0 80 88" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="ih-lit" x1="10%" y1="10%" x2="90%" y2="90%">
        <stop offset="0%" stop-color="#6FA378"/>
        <stop offset="100%" stop-color="#487852"/>
      </linearGradient>
      <linearGradient id="ih-shd" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#3B6644"/>
        <stop offset="100%" stop-color="#224129"/>
      </linearGradient>
    </defs>
    <!-- 兜帽多边形刻面 -->
    <polygon points="27,19 33,9 47,9 53,19 40,28" fill="#5D9267"/>
    <polygon points="40,9 47,9 53,19 40,28" fill="#3E6B47"/>
    <polygon points="33,15 40,12 47,15 40,25" fill="#1F3825"/>
    <!-- 衣身左右刻面 -->
    <polygon points="21,23 40,27 40,78 21,78" fill="url(#ih-lit)"/>
    <polygon points="40,27 59,23 59,78 40,78" fill="url(#ih-shd)"/>
    <!-- 左右长袖刻面 -->
    <polygon points="8,60 15,27 23,23 22,47 16,64" fill="#5D9166"/>
    <polygon points="57,23 65,27 72,60 64,64 58,47" fill="#2A4F32"/>
    <!-- 罗纹下摆与袖口 -->
    <polygon points="21,72 59,72 59,78 21,78" fill="#26472E"/>
    <polygon points="8,60 16,64 14,68 7,64" fill="#26472E"/>
    <polygon points="64,64 72,60 73,64 66,68" fill="#1D3823"/>
    <!-- 袋鼠口袋与抽绳 -->
    <polygon points="27,52 53,52 55,67 25,67" fill="#2F5738" stroke="#1E130C" stroke-width="2" stroke-linejoin="round"/>
    <path d="M36 27 L35 41 M44 27 L45 41" stroke="#F6D888" stroke-width="2.4" stroke-linecap="round"/>
    <!-- 刻面高光棱线 -->
    <path d="M40 28 V51 M22 25 L40 31 L58 25" stroke="#9ED0A6" stroke-width="1.3" stroke-opacity="0.58"/>
    <!-- 毛笔墨线外轮廓 -->
    <path d="M27 19 L33 9 H47 L53 19 L65 27 L73 64 L65 68 L59 50 V78 H21 V50 L15 68 L7 64 L15 27 Z" stroke="#1E130C" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M33 9 H47" stroke="#1E130C" stroke-width="4.2" stroke-linecap="round"/>
    <path d="M12 44 L15 31" stroke="#FAF2E0" stroke-width="1.2" stroke-dasharray="4 3" opacity="0.72"/>
  </svg>`,

  // 2. 牛仔裤（靛蓝刻面直筒牛仔裤 + 金线明缝）
  item_jeans: `<svg viewBox="0 0 72 96" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="ij-lit" x1="10%" y1="10%" x2="90%" y2="90%">
        <stop offset="0%" stop-color="#6F9AC9"/>
        <stop offset="100%" stop-color="#446E9E"/>
      </linearGradient>
      <linearGradient id="ij-shd" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#395E8B"/>
        <stop offset="100%" stop-color="#203A5C"/>
      </linearGradient>
    </defs>
    <!-- 左腿与右腿刻面 -->
    <polygon points="16,10 36,10 36,36 31,87 14,87" fill="url(#ij-lit)"/>
    <polygon points="36,10 56,10 58,87 41,87 36,36" fill="url(#ij-shd)"/>
    <!-- 大腿与膝盖几何高光面 -->
    <polygon points="17,34 32,34 30,54 16,54" fill="#84AEDB" fill-opacity="0.45"/>
    <polygon points="40,38 54,38 55,54 41,54" fill="#547EAC" fill-opacity="0.32"/>
    <!-- 腰头与黄铜扣 -->
    <polygon points="16,10 56,10 56,19 16,19" fill="#274469"/>
    <circle cx="36" cy="14.5" r="2.6" fill="#F2C85B" stroke="#1E130C" stroke-width="1.4"/>
    <!-- 金色缝线与口袋 -->
    <path d="M17 19 H55 M36 19 V34 M18 24 L26 28 M54 24 L46 28" stroke="#F0C86A" stroke-width="1.8" stroke-linecap="round"/>
    <!-- 裤脚翻边 -->
    <polygon points="14,79 31,79 31,87 14,87" fill="#92B8DF"/>
    <polygon points="41,79 58,79 58,87 41,87" fill="#5D84B0"/>
    <!-- 毛笔外轮廓 -->
    <path d="M16 10 H56 L58 87 H41 L36 37 L31 87 H14 Z" stroke="#1E130C" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M16 10 H56" stroke="#1E130C" stroke-width="4.2" stroke-linecap="round"/>
    <path d="M56.5 42 L57.5 64" stroke="#FAF2E0" stroke-width="1.2" stroke-dasharray="4 3" opacity="0.72"/>
  </svg>`,

  // 3. 棒球帽（宽格陶土红褐刻面棒球帽）
  item_cap: `<svg viewBox="0 0 112 72" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="ic-lit" x1="12%" y1="10%" x2="88%" y2="90%">
        <stop offset="0%" stop-color="#EB8E5E"/>
        <stop offset="100%" stop-color="#C65A32"/>
      </linearGradient>
      <linearGradient id="ic-shd" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#A84220"/>
        <stop offset="100%" stop-color="#732812"/>
      </linearGradient>
    </defs>
    <!-- 帽顶金扣 -->
    <polygon points="46,12 53,9 60,12 53,16" fill="#F2C85B" stroke="#1E130C" stroke-width="2.4" stroke-linejoin="round"/>
    <!-- 帽冠三大刻面 -->
    <polygon points="16,49 22,27 36,16 53,14 45,49" fill="url(#ic-lit)"/>
    <polygon points="53,14 70,18 81,31 82,47 45,49" fill="#C65A32"/>
    <polygon points="70,18 81,31 84,48 72,48" fill="url(#ic-shd)"/>
    <!-- 厚实刻面帽檐 -->
    <polygon points="41,49 82,46 102,55 84,62 46,59" fill="#8A3016"/>
    <polygon points="41,49 82,46 95,52 55,55" fill="#B84A26"/>
    <!-- 装饰棱线与帽片缝 -->
    <path d="M53 14 L45 49 M22 45 H81" stroke="#F8C9A2" stroke-width="1.5" stroke-opacity="0.68"/>
    <!-- 毛笔墨线外轮廓 -->
    <path d="M16 49 L22 27 L36 16 L53 14 L70 18 L81 31 L83 46 L102 55 L84 62 L46 59 L40 53 L16 52 Z" stroke="#1E130C" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M22 27 L36 16 L53 14 L70 18" stroke="#1E130C" stroke-width="4.4" stroke-linecap="round"/>
    <path d="M30 20 L46 15" stroke="#FAF2E0" stroke-width="1.3" stroke-dasharray="4 3" opacity="0.75"/>
  </svg>`,

  // 4. 圆框眼镜（八角刻面复古镜框 + 青瓷玻璃高光）
  item_glasses: `<svg viewBox="0 0 80 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="ig-lens" x1="10%" y1="10%" x2="90%" y2="90%">
        <stop offset="0%" stop-color="#F4FCF8"/>
        <stop offset="55%" stop-color="#CAE4DE"/>
        <stop offset="100%" stop-color="#92BCB6"/>
      </linearGradient>
    </defs>
    <!-- 镜腿 -->
    <path d="M10 30 L17 15 L26 12 M70 30 L63 15 L54 12" stroke="#1E130C" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- 左镜片刻面 -->
    <polygon points="14,26 24,22 33,27 34,39 27,48 16,48 10,39" fill="url(#ig-lens)"/>
    <polygon points="14,26 24,22 28,30 14,39" fill="#FFFFFF" fill-opacity="0.68"/>
    <!-- 右镜片刻面 -->
    <polygon points="47,27 56,22 66,26 70,39 64,48 53,48 46,39" fill="url(#ig-lens)"/>
    <polygon points="47,27 56,22 60,30 47,39" fill="#FFFFFF" fill-opacity="0.68"/>
    <!-- 鎏金鼻梁桥 -->
    <path d="M33 33 L40 29.5 L47 33" stroke="#D49B34" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- 毛笔外轮廓 -->
    <polygon points="14,26 24,22 33,27 34,39 27,48 16,48 10,39" stroke="#1E130C" stroke-width="3.6" stroke-linejoin="round"/>
    <polygon points="47,27 56,22 66,26 70,39 64,48 53,48 46,39" stroke="#1E130C" stroke-width="3.6" stroke-linejoin="round"/>
    <path d="M33 33 L40 29.5 L47 33" stroke="#1E130C" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M16 24.5 L24 22" stroke="#FAF2E0" stroke-width="1.2" stroke-dasharray="3 2" opacity="0.72"/>
  </svg>`,

  // 5. 运动鞋（朱陶红刻面高帮运动鞋）
  item_sneakers: `<svg viewBox="0 0 84 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="is-lit" x1="10%" y1="10%" x2="90%" y2="90%">
        <stop offset="0%" stop-color="#EB7856"/>
        <stop offset="100%" stop-color="#C44628"/>
      </linearGradient>
      <linearGradient id="is-shd" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#A6341C"/>
        <stop offset="100%" stop-color="#701E0E"/>
      </linearGradient>
    </defs>
    <!-- 鞋帮刻面 -->
    <polygon points="12,18 30,13 44,30 35,45 10,45" fill="url(#is-lit)"/>
    <polygon points="35,45 44,30 62,35 73,45" fill="url(#is-shd)"/>
    <!-- 米白刻面鞋头 -->
    <polygon points="57,35 71,40 73,46 56,46" fill="#FCF5E6"/>
    <!-- 刻面鞋底 -->
    <polygon points="9,45 75,45 73,54 11,54" fill="#F5E8CE"/>
    <polygon points="10,50 74,50 73,54 11,54" fill="#D2BA92"/>
    <!-- 白色鞋带 -->
    <path d="M34 21 L42 23 M39 26 L47 28 M44 31 L52 33" stroke="#FFF9EC" stroke-width="2.6" stroke-linecap="round"/>
    <!-- 侧面金色小徽 -->
    <polygon points="20,33 27,31 28,37 21,39" fill="#F2CA64" stroke="#1E130C" stroke-width="1.4"/>
    <!-- 毛笔墨线外轮廓 -->
    <path d="M12 18 L30 13 L45 30 L64 35 L74 44 L73 54 L11 54 L9 45 Z" stroke="#1E130C" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M10 45 H74" stroke="#1E130C" stroke-width="2.4"/>
    <path d="M22 53.5 H56" stroke="#FAF2E0" stroke-width="1.2" stroke-dasharray="4 3" opacity="0.72"/>
  </svg>`,

  // 6. 风衣（驼金刻面双排扣风衣 + 极小红印章）
  item_trench: `<svg viewBox="0 0 80 92" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="it-lit" x1="10%" y1="10%" x2="90%" y2="90%">
        <stop offset="0%" stop-color="#ECC88A"/>
        <stop offset="100%" stop-color="#C8954C"/>
      </linearGradient>
      <linearGradient id="it-shd" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#B47F38"/>
        <stop offset="100%" stop-color="#80541E"/>
      </linearGradient>
    </defs>
    <!-- 内领深棕 -->
    <polygon points="30,11 40,32 50,11" fill="#462B18"/>
    <!-- 衣身左右刻面 -->
    <polygon points="21,18 30,11 40,32 40,83 19,83" fill="url(#it-lit)"/>
    <polygon points="50,11 59,18 61,83 40,83 40,32" fill="url(#it-shd)"/>
    <!-- 左右袖子 -->
    <polygon points="8,62 14,22 22,18 21,47 16,66" fill="#DDB26E"/>
    <polygon points="58,18 66,22 72,62 64,66 59,47" fill="#98672A"/>
    <!-- 刻面大翻领 -->
    <polygon points="30,11 23,27 35,34" fill="#F6DAA2" stroke="#1E130C" stroke-width="2" stroke-linejoin="round"/>
    <polygon points="50,11 57,27 45,34" fill="#CA974E" stroke="#1E130C" stroke-width="2" stroke-linejoin="round"/>
    <!-- 腰带与黄铜方扣 -->
    <polygon points="21,48 59,48 59,54 21,54" fill="#7A4E1C" stroke="#1E130C" stroke-width="2"/>
    <rect x="36" y="46.5" width="8" height="9" fill="#F4CE6A" stroke="#1E130C" stroke-width="1.8"/>
    <!-- 双排深木纽扣 -->
    <circle cx="32" cy="63" r="2.2" fill="#2A180C"/>
    <circle cx="48" cy="63" r="2.2" fill="#2A180C"/>
    <circle cx="32" cy="73" r="2.2" fill="#2A180C"/>
    <circle cx="48" cy="73" r="2.2" fill="#2A180C"/>
    <!-- 毛笔外轮廓 -->
    <path d="M30 11 L14 22 L8 62 L16 66 L20 50 L19 83 H61 L60 50 L64 66 L72 62 L66 22 L50 11 Z" stroke="#1E130C" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M67 34 L70 52" stroke="#FAF2E0" stroke-width="1.2" stroke-dasharray="4 3" opacity="0.72"/>
    <!-- 极小红印章（全套第 2 处点缀） -->
    <rect x="64" y="75" width="9" height="9" rx="1" fill="#C43022" stroke="#7A180E" stroke-width="0.9"/>
    <path d="M66.5 78 H70.5 M68.5 77 V82" stroke="#FFF4DC" stroke-width="1.2" stroke-linecap="round"/>
  </svg>`,

  // 7. 针织围巾（朱红 + 小人粉条纹刻面围巾）
  item_scarf: `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="isc-lit" x1="10%" y1="10%" x2="90%" y2="90%">
        <stop offset="0%" stop-color="#E45C44"/>
        <stop offset="100%" stop-color="#B82F20"/>
      </linearGradient>
    </defs>
    <!-- 垂落长巾刻面 -->
    <polygon points="39,34 59,34 61,67 39,67" fill="#B22B1C"/>
    <polygon points="39,34 49,34 50,67 39,67" fill="#D44632"/>
    <!-- 粉色与暖金装饰条纹（呼应小人粉色） -->
    <polygon points="39,46 60,46 60.5,52 39,52" fill="#F28CA6"/>
    <polygon points="39,56 60.5,56 61,60 39,60" fill="#F2CA64"/>
    <!-- 围巾流苏 -->
    <path d="M42 67 V74 M47 67 V75 M53 67 V75 M58 67 V74" stroke="#1E130C" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M42 67 V73 M47 67 V74 M53 67 V74 M58 67 V73" stroke="#E86A54" stroke-width="1.2" stroke-linecap="round"/>
    <!-- 颈部环绕刻面 -->
    <polygon points="16,22 26,12 54,12 64,22 61,35 20,35" fill="url(#isc-lit)"/>
    <polygon points="26,12 54,12 50,23 22,23" fill="#F07A62"/>
    <polygon points="20,25 60,25 58,31 21,31" fill="#F28CA6" fill-opacity="0.88"/>
    <!-- 毛笔外轮廓 -->
    <path d="M16 22 L26 12 H54 L64 22 L61 35 H59 L61 67 H39 V35 H20 Z" stroke="#1E130C" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M20 35 H59" stroke="#1E130C" stroke-width="2.6"/>
    <path d="M28 12 H48" stroke="#FAF2E0" stroke-width="1.2" stroke-dasharray="4 3" opacity="0.72"/>
  </svg>`,

  // 8. 短发（宽格：左侧清晰刻面短发轮廓 + 右侧独立暖木小梳子，绝不糊成黑块）
  item_hair: `<svg viewBox="0 0 120 72" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="ihr-lit" x1="10%" y1="10%" x2="90%" y2="90%">
        <stop offset="0%" stop-color="#6E4E39"/>
        <stop offset="100%" stop-color="#4A3224"/>
      </linearGradient>
      <linearGradient id="ihr-shd" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#3B251A"/>
        <stop offset="100%" stop-color="#22140D"/>
      </linearGradient>
      <linearGradient id="ihr-comb" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#F5D38A"/>
        <stop offset="55%" stop-color="#D49A42"/>
        <stop offset="100%" stop-color="#9A6620"/>
      </linearGradient>
    </defs>
    <!-- 左侧：清晰蓬松短发刻面（顶冠 + 分层锯齿刘海 + 左右鬓角，留白出脸型轮廓） -->
    <polygon points="13,30 20,13 38,8 39,25 24,33" fill="url(#ihr-lit)"/>
    <polygon points="38,8 56,11 65,24 53,30 39,25" fill="#5D402E"/>
    <polygon points="13,30 24,33 23,49 16,56 10,44" fill="url(#ihr-shd)"/>
    <polygon points="53,30 65,24 68,41 61,52 55,40" fill="url(#ihr-shd)"/>
    <!-- 清晰分层刘海刻面 -->
    <polygon points="24,33 32,24 38,35 29,39" fill="#4C3325"/>
    <polygon points="32,24 45,24 46,36 38,35" fill="#674835"/>
    <polygon points="45,24 55,29 55,38 46,36" fill="#3A2419"/>
    <!-- 发顶反光折线 -->
    <path d="M22 18 L38 13 L54 16" stroke="#B0876A" stroke-width="2" stroke-linecap="round"/>
    <!-- 短发毛笔外轮廓 -->
    <path d="M16 56 L10 44 L13 30 L20 13 L38 8 L56 11 L65 24 L68 41 L61 52 L55 39 L46 36 L38 35 L29 39 L23.5 34 L23 49 Z" stroke="#1E130C" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M20 13 L38 8 L56 11" stroke="#1E130C" stroke-width="4.2" stroke-linecap="round"/>
    <path d="M27 11 L43 8.8" stroke="#FAF2E0" stroke-width="1.2" stroke-dasharray="4 3" opacity="0.72"/>

    <!-- 右侧：独立斜置小木梳（与头发清晰分离） -->
    <g transform="translate(2 0)">
      <!-- 梳背厚实刻面 -->
      <polygon points="76,47 104,19 112,26 84,54" fill="url(#ihr-comb)"/>
      <polygon points="76,47 104,19 108,22.5 80,50.5" fill="#FCE5AA"/>
      <!-- 6 根清晰梳齿 -->
      <path d="M84 53 L92 61 M89 48 L97 56 M94 43 L102 51 M99 38 L107 46 M104 33 L112 41 M109 28 L117 36" stroke="#1E130C" stroke-width="3.0" stroke-linecap="round"/>
      <path d="M84 53 L91.2 60.2 M89 48 L96.2 55.2 M94 43 L101.2 50.2 M99 38 L106.2 45.2 M104 33 L111.2 40.2" stroke="#E0AB54" stroke-width="1.3" stroke-linecap="round"/>
      <!-- 梳背墨线 -->
      <polygon points="76,47 104,19 112,26 84,54" stroke="#1E130C" stroke-width="3.0" stroke-linejoin="round"/>
    </g>
  </svg>`,

  // 9. 墨点与桃花瓣点缀（干净低多边形，无杂乱噪点）
  ink_dots: `<svg viewBox="0 0 60 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <polygon points="10,16 14,12 19,15 17,21 11,21" fill="#3A2A1E" fill-opacity="0.78"/>
    <polygon points="27,10 31,8 34,11 32,15 28,14" fill="#F28CA6"/>
    <polygon points="29,11 34,11 32,15" fill="#D94F78"/>
    <polygon points="44,18 48,16 50,20 46,23" fill="#3A2A1E" fill-opacity="0.58"/>
    <polygon points="36,24 39,23 40,26 37,27" fill="#C98F32" fill-opacity="0.72"/>
  </svg>`,

  // 10. 粗实刻面毛笔分隔线（ink_swash：足够粗实，两端收锋）
  ink_swash: `<svg viewBox="0 0 360 16" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
    <polygon points="4,8 28,4 168,3 296,5 356,8 298,12 164,13 30,11" fill="#2A1B12"/>
    <polygon points="28,4 168,3 296,5 284,7 166,6 32,7" fill="#4E3626" fill-opacity="0.55"/>
    <!-- 笔锋飞白 -->
    <path d="M238 8 H286" stroke="#FBF4E4" stroke-width="1.3" stroke-dasharray="14 8 6 10" opacity="0.65"/>
  </svg>`,

  // 11. 飞白干笔触（干净简约的刻面笔锋，无颗粒杂点）
  ink_dry: `<svg viewBox="0 0 140 14" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
    <polygon points="4,7 36,4 72,6 64,9 32,10" fill="#2B1C12" fill-opacity="0.78"/>
    <polygon points="82,6 112,5 136,7 110,9 84,8.5" fill="#2B1C12" fill-opacity="0.65"/>
  </svg>`,

  // 12. 刻面红印章「沙河」（清晰朱文印，无噪点滤镜）
  ink_seal: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <!-- 左上亮面与右下暗面切角红印底座 -->
    <polygon points="5,2 43,2 46,5 46,43 43,46 5,46 2,43 2,5" fill="#C22E20"/>
    <polygon points="5,2 43,2 46,5 38,10 10,10 10,38 5,46 2,43 2,5" fill="#DC4432"/>
    <polygon points="7,7 41,7 41,41 7,41" fill="none" stroke="#FFF3D8" stroke-width="1.8" stroke-linejoin="miter"/>
    <!-- 右列「沙」字（篆意几何笔画） -->
    <path d="M28 13 L30 15 M27 21 L30 23 M28 35 L30 29 M34 13 V32 M31 19 L37 19 M31 27 L37 22 M36 27 L38 35" stroke="#FFF5DE" stroke-width="2.1" stroke-linecap="square" stroke-linejoin="miter"/>
    <!-- 左列「河」字 -->
    <path d="M12 13 L14 15 M11 21 L14 23 M12 35 L14 29 M16 14 H24 M22 14 V35 L19 34 M16 20 H20 V27 H16 Z" stroke="#FFF5DE" stroke-width="2.1" stroke-linecap="square" stroke-linejoin="miter"/>
  </svg>`
});
