window.SHAHE_THUMBS = window.SHAHE_THUMBS || {};
Object.assign(window.SHAHE_THUMBS, {
  // 体型：标准（粉色低多边形刻面半身 + 青绿比例基准线）
  thumb_body_std: `<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
    <polygon points="80,140 124,126 80,114 36,126" fill="#DCE8E5"/>
    <!-- 躯干刻面（左亮右暗） -->
    <polygon points="62,74 80,71 80,132 54,132" fill="#F59BB3"/>
    <polygon points="80,71 98,74 106,132 80,132" fill="#E86E92"/>
    <!-- 双肩与手臂 -->
    <polygon points="62,74 44,86 40,128 54,128 58,92" fill="#F7AEC1"/>
    <polygon points="98,74 116,86 120,128 106,128 102,92" fill="#D9577E"/>
    <!-- 颈部 -->
    <polygon points="69,62 80,62 80,74 64,74" fill="#F28CA6"/>
    <polygon points="80,62 91,62 96,74 80,74" fill="#DC5E85"/>
    <!-- 头部多边形刻面（光头无嘴） -->
    <polygon points="80,22 65,30 63,56 69,66 80,68" fill="#F7A6BB"/>
    <polygon points="80,22 95,30 97,56 91,66 80,68" fill="#E66B90"/>
    <polygon points="80,22 69,28 80,34 91,28" fill="#FBC2D1"/>
    <!-- v89 眼睛 -->
    <circle cx="72" cy="44" r="6.2" fill="#FFFFFF"/>
    <circle cx="88" cy="44" r="6.2" fill="#FFFFFF"/>
    <circle cx="72.4" cy="44" r="3.2" fill="#3B5387"/>
    <circle cx="87.6" cy="44" r="3.2" fill="#3B5387"/>
    <!-- 建筑感比例标尺细线 -->
    <line x1="34" y1="84" x2="34" y2="128" stroke="#4FB3A9" stroke-width="1.6"/>
    <line x1="126" y1="84" x2="126" y2="128" stroke="#4FB3A9" stroke-width="1.6"/>
    <polygon points="34,84 38,88 30,88" fill="#4FB3A9"/>
    <polygon points="126,84 130,88 122,88" fill="#4FB3A9"/>
  </svg>`,

  // 体型：偏瘦（纤细修长轮廓 + 内收青绿标线）
  thumb_body_slim: `<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
    <polygon points="80,142 114,130 80,120 46,130" fill="#DCE8E5"/>
    <!-- 修长躯干 -->
    <polygon points="67,72 80,70 80,136 62,136" fill="#F59BB3"/>
    <polygon points="80,70 93,72 98,136 80,136" fill="#E86E92"/>
    <!-- 窄肩细臂 -->
    <polygon points="67,72 54,84 51,132 61,132 64,90" fill="#F7AEC1"/>
    <polygon points="93,72 106,84 109,132 99,132 96,90" fill="#D9577E"/>
    <!-- 细颈 -->
    <polygon points="71,60 80,60 80,72 68,72" fill="#F28CA6"/>
    <polygon points="80,60 89,60 92,72 80,72" fill="#DC5E85"/>
    <!-- 偏窄头部 -->
    <polygon points="80,18 67,26 66,54 71,63 80,65" fill="#F7A6BB"/>
    <polygon points="80,18 93,26 94,54 89,63 80,65" fill="#E66B90"/>
    <polygon points="80,18 71,24 80,30 89,24" fill="#FBC2D1"/>
    <!-- v89 眼睛 -->
    <circle cx="73" cy="40" r="5.8" fill="#FFFFFF"/>
    <circle cx="87" cy="40" r="5.8" fill="#FFFFFF"/>
    <circle cx="73.3" cy="40" r="3" fill="#3B5387"/>
    <circle cx="86.7" cy="40" r="3" fill="#3B5387"/>
    <!-- 内收比例箭头 -->
    <line x1="36" y1="98" x2="48" y2="98" stroke="#4FB3A9" stroke-width="1.8"/>
    <polygon points="48,98 43,94 43,102" fill="#4FB3A9"/>
    <line x1="124" y1="98" x2="112" y2="98" stroke="#4FB3A9" stroke-width="1.8"/>
    <polygon points="112,98 117,94 117,102" fill="#4FB3A9"/>
  </svg>`,

  // 体型：壮实（宽肩厚实几何块面 + 外扩薰衣草/青绿标线）
  thumb_body_strong: `<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
    <polygon points="80,142 134,126 80,112 26,126" fill="#DCE8E5"/>
    <!-- 宽厚躯干 -->
    <polygon points="54,74 80,70 80,134 46,134" fill="#F59BB3"/>
    <polygon points="80,70 106,74 114,134 80,134" fill="#E86E92"/>
    <!-- 宽肩粗臂 -->
    <polygon points="54,74 30,86 26,130 46,130 50,94" fill="#F7AEC1"/>
    <polygon points="106,74 130,86 134,130 114,130 110,94" fill="#D9577E"/>
    <!-- 粗颈 -->
    <polygon points="66,62 80,62 80,74 58,74" fill="#F28CA6"/>
    <polygon points="80,62 94,62 102,74 80,74" fill="#DC5E85"/>
    <!-- 头部 -->
    <polygon points="80,24 64,32 62,56 68,66 80,68" fill="#F7A6BB"/>
    <polygon points="80,24 96,32 98,56 92,66 80,68" fill="#E66B90"/>
    <polygon points="80,24 69,30 80,35 91,30" fill="#FBC2D1"/>
    <!-- v89 眼睛 -->
    <circle cx="72" cy="45" r="6" fill="#FFFFFF"/>
    <circle cx="88" cy="45" r="6" fill="#FFFFFF"/>
    <circle cx="72.4" cy="45" r="3.1" fill="#3B5387"/>
    <circle cx="87.6" cy="45" r="3.1" fill="#3B5387"/>
    <!-- 外扩肩宽标线 -->
    <line x1="22" y1="74" x2="36" y2="74" stroke="#8E9BE0" stroke-width="1.8"/>
    <polygon points="22,74 27,70 27,78" fill="#8E9BE0"/>
    <line x1="138" y1="74" x2="124" y2="74" stroke="#8E9BE0" stroke-width="1.8"/>
    <polygon points="138,74 133,70 133,78" fill="#8E9BE0"/>
  </svg>`,

  // 短发（真）— 利落折纸碎发斜刘海，墨灰与青灰刻面
  thumb_hair: `<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
    <!-- 极淡头部模型衬底 -->
    <polygon points="80,136 52,120 48,74 80,58 112,74 108,120" fill="#E7EFECEB"/>
    <polygon points="80,136 108,120 112,74 80,58" fill="#D8E5E2"/>
    <!-- 短发顶部高光刻面 -->
    <polygon points="44,62 66,26 98,28 84,54" fill="#4A5D63"/>
    <polygon points="98,28 122,52 114,76 84,54" fill="#2F3E42"/>
    <!-- 前额斜刘海折面 -->
    <polygon points="44,62 84,54 72,78 46,84" fill="#3A4B50"/>
    <polygon points="84,54 114,76 96,74 72,78" fill="#253236"/>
    <!-- 鬓角与发梢锐角 -->
    <polygon points="44,62 36,92 48,104 52,80" fill="#2F3E42"/>
    <polygon points="114,76 124,94 112,104 108,82" fill="#1F2A2E"/>
    <polygon points="66,26 84,18 98,28 82,36" fill="#637A80"/>
    <!-- 顶部一小块青绿反光发丝点睛 -->
    <polygon points="74,24 90,26 84,36 70,32" fill="#4FB3A9"/>
  </svg>`,

  // 长发 — 垂落几何长直发，薰衣草蓝灰与墨灰分层刻面
  thumb_hair_long: `<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
    <!-- 后发披肩大块面 -->
    <polygon points="42,58 30,134 54,142 64,96" fill="#46566A"/>
    <polygon points="118,58 130,134 106,142 96,96" fill="#2B3746"/>
    <!-- 淡色脸模 -->
    <polygon points="80,126 56,110 54,70 80,56 106,70 104,110" fill="#E7EFEC"/>
    <polygon points="80,126 104,110 106,70 80,56" fill="#D8E5E2"/>
    <!-- 头顶中分刻面 -->
    <polygon points="80,22 48,38 42,64 62,74 80,46" fill="#5A6C82"/>
    <polygon points="80,22 112,38 118,64 98,74 80,46" fill="#374657"/>
    <!-- 垂顺侧缕 -->
    <polygon points="42,64 56,72 52,138 34,132" fill="#6D8099"/>
    <polygon points="118,64 104,72 108,138 126,132" fill="#324050"/>
    <!-- 薰衣草发丝高光片 -->
    <polygon points="56,36 74,28 70,48 52,54" fill="#8E9BE0"/>
  </svg>`,

  // 卷发 — 多面体云朵蓬松卷发，暖墨灰配粉色发卡点睛
  thumb_hair_curly: `<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
    <!-- 蓬松外圈卷块 -->
    <polygon points="38,54 24,78 36,108 58,100" fill="#3D4C52"/>
    <polygon points="122,54 136,78 124,108 102,100" fill="#263338"/>
    <polygon points="34,102 48,128 68,118 58,96" fill="#2F3E42"/>
    <polygon points="126,102 112,128 92,118 102,96" fill="#1F2A2E"/>
    <!-- 淡色脸模 -->
    <polygon points="80,130 56,114 54,72 80,60 106,72 104,114" fill="#E7EFEC"/>
    <!-- 顶部多面卷发团 -->
    <polygon points="52,32 80,20 108,32 96,56 64,56" fill="#54666D"/>
    <polygon points="34,54 54,32 70,56 50,74" fill="#46585E"/>
    <polygon points="126,54 106,32 90,56 110,74" fill="#2F3E42"/>
    <polygon points="62,50 80,44 98,50 88,68 72,68" fill="#3A4B50"/>
    <!-- 粉色折纸发卡点缀 -->
    <polygon points="94,44 110,50 106,58 90,52" fill="#F28CA6"/>
  </svg>`,

  // 马尾 — 高束几何马尾 + 青绿发圈
  thumb_hair_ponytail: `<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
    <!-- 飘逸高马尾折面（向右侧舒展） -->
    <polygon points="98,38 128,32 138,68 114,76" fill="#4A5D63"/>
    <polygon points="114,76 138,68 134,112 114,124 106,96" fill="#2F3E42"/>
    <polygon points="114,76 124,94 114,124 102,102" fill="#3B4D52"/>
    <!-- 淡色脸模 -->
    <polygon points="72,134 46,118 44,74 72,58 98,74 96,118" fill="#E7EFEC"/>
    <polygon points="72,134 96,118 98,74 72,58" fill="#D8E5E2"/>
    <!-- 束发主体 -->
    <polygon points="44,68 58,34 88,34 98,64 74,56" fill="#3A4B50"/>
    <polygon points="58,34 74,26 94,36 86,52" fill="#5A7076"/>
    <polygon points="44,68 54,76 48,96 38,88" fill="#2F3E42"/>
    <!-- 青绿几何发圈 -->
    <polygon points="90,34 102,30 106,46 94,48" fill="#4FB3A9"/>
    <polygon points="94,48 106,46 102,52 92,52" fill="#399188"/>
  </svg>`,

  // 棒球帽（真）— 青绿与奶白刻面拼色 + 粉色顶扣与帽舌
  thumb_cap: `<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
    <!-- 地面淡投影 -->
    <polygon points="34,116 128,116 116,126 44,126" fill="#DCE8E5"/>
    <!-- 帽冠左亮面 -->
    <polygon points="74,40 42,56 34,94 74,92" fill="#64C4BA"/>
    <!-- 帽冠前中奶白面 -->
    <polygon points="74,40 102,50 106,90 74,92" fill="#F7F6F1"/>
    <!-- 帽冠右侧暗面 -->
    <polygon points="102,50 116,66 116,94 106,90" fill="#3D9A91"/>
    <!-- 顶部粉色几何扣 -->
    <polygon points="74,34 82,38 74,43 66,38" fill="#F28CA6"/>
    <!-- 帽檐（向前右伸出，立体上下双刻面） -->
    <polygon points="72,90 138,94 128,108 62,102" fill="#2F3E42"/>
    <polygon points="62,102 128,108 122,113 58,107" fill="#1E292C"/>
    <!-- 帽冠前额粉色小几何徽章 -->
    <polygon points="88,64 96,72 88,80 80,72" fill="#F28CA6"/>
    <!-- 帽底收边 -->
    <polygon points="34,94 72,90 68,100 36,102" fill="#388D85"/>
  </svg>`
});
