window.SHAHE_THUMBS = window.SHAHE_THUMBS || {};
Object.assign(window.SHAHE_THUMBS, {
  // 毛线帽 — 粉色多面体毛线帽 + 奶白翻边 + 多面毛球
  thumb_hat_beanie: `<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
    <polygon points="36,120 124,120 112,130 48,130" fill="#DCE8E5"/>
    <!-- 顶部多面体毛球 -->
    <polygon points="80,22 92,30 88,42 72,42 68,30" fill="#F7F6F1"/>
    <polygon points="80,22 92,30 88,42 80,38" fill="#E3E6E2"/>
    <!-- 帽身左中右三刻面 -->
    <polygon points="80,38 46,56 38,94 64,94" fill="#F7A3B8"/>
    <polygon points="80,38 64,94 96,94" fill="#F28CA6"/>
    <polygon points="80,38 114,56 122,94 96,94" fill="#DC5F86"/>
    <!-- 针织折线棱纹 -->
    <line x1="66" y1="48" x2="54" y2="92" stroke="#FBC5D3" stroke-width="1.6"/>
    <line x1="94" y1="48" x2="106" y2="92" stroke="#C84C73" stroke-width="1.6"/>
    <!-- 宽厚奶白翻边 -->
    <polygon points="34,92 80,88 80,118 36,116" fill="#F7F6F1"/>
    <polygon points="80,88 126,92 124,116 80,118" fill="#E4EBE8"/>
    <!-- 青绿小织标 -->
    <polygon points="94,97 110,98 110,111 94,110" fill="#4FB3A9"/>
    <polygon points="98,101 106,101.5 106,106.5 98,106" fill="#F7F6F1"/>
  </svg>`,

  // 渔夫帽 — 薰衣草蓝紫与奶白低多边形宽檐帽
  thumb_hat_bucket: `<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
    <polygon points="24,118 136,118 120,130 40,130" fill="#DCE8E5"/>
    <!-- 帽顶平切面 -->
    <polygon points="56,42 104,42 110,50 50,50" fill="#B2BCEF"/>
    <!-- 帽冠左右刻面 -->
    <polygon points="50,50 80,50 80,86 44,88" fill="#9AA7E6"/>
    <polygon points="80,50 110,50 116,88 80,86" fill="#7886CE"/>
    <!-- 粉色帽带 -->
    <polygon points="45,78 80,76 80,86 44,88" fill="#F28CA6"/>
    <polygon points="80,76 115,78 116,88 80,86" fill="#D95A82"/>
    <!-- 下垂宽帽檐（左亮右暗） -->
    <polygon points="44,88 80,86 80,116 20,108" fill="#F7F6F1"/>
    <polygon points="80,86 116,88 140,108 80,116" fill="#DCE4EC"/>
    <!-- 帽檐内侧暗面 -->
    <polygon points="20,108 80,116 140,108 118,120 80,124 42,120" fill="#2F3E42"/>
  </svg>`,

  // 眼型：圆眼（一对眼睛特写，呼应锁定小人 v89 圆眼）
  thumb_eyes_round: `<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
    <!-- 粉色小人眼周刻面底衬 -->
    <polygon points="18,46 80,38 80,122 18,114" fill="#F6A2B7"/>
    <polygon points="80,38 142,46 142,114 80,122" fill="#EC85A2"/>
    <!-- 左眼 -->
    <circle cx="52" cy="80" r="22" fill="#FFFFFF"/>
    <circle cx="53.5" cy="80" r="11.5" fill="#3B5387"/>
    <polygon points="48,73 53,73 51,78 46,78" fill="#FFFFFF"/>
    <!-- 右眼 -->
    <circle cx="108" cy="80" r="22" fill="#FFFFFF"/>
    <circle cx="106.5" cy="80" r="11.5" fill="#3B5387"/>
    <polygon points="102,73 107,73 105,78 100,78" fill="#FFFFFF"/>
    <!-- 鼻梁轻折线 -->
    <polygon points="80,68 83,92 77,92" fill="#E37394"/>
  </svg>`,

  // 眼型：杏眼（修长微扬的几何杏仁眼一对）
  thumb_eyes_almond: `<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
    <polygon points="18,46 80,38 80,122 18,114" fill="#F6A2B7"/>
    <polygon points="80,38 142,46 142,114 80,122" fill="#EC85A2"/>
    <!-- 左杏眼 -->
    <polygon points="24,80 42,66 64,68 72,82 58,92 38,90" fill="#FFFFFF"/>
    <polygon points="48,70 59,78 52,90 41,82" fill="#3B5387"/>
    <polygon points="48,70 54,74 49,81 44,77" fill="#4FB3A9"/>
    <polyline points="22,78 42,64 66,67" stroke="#2F3E42" stroke-width="3" stroke-linejoin="miter"/>
    <!-- 右杏眼 -->
    <polygon points="136,80 118,66 96,68 88,82 102,92 122,90" fill="#FFFFFF"/>
    <polygon points="112,70 101,78 108,90 119,82" fill="#3B5387"/>
    <polygon points="112,70 106,74 111,81 116,77" fill="#4FB3A9"/>
    <polyline points="138,78 118,64 94,67" stroke="#2F3E42" stroke-width="3" stroke-linejoin="miter"/>
  </svg>`,

  // 眼型：困倦（半垂低多边形眼睑一对）
  thumb_eyes_sleepy: `<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
    <polygon points="18,46 80,38 80,122 18,114" fill="#F6A2B7"/>
    <polygon points="80,38 142,46 142,114 80,122" fill="#EC85A2"/>
    <!-- 左眼下半眼白与半露瞳孔 -->
    <polygon points="28,78 72,78 66,94 36,94" fill="#FFFFFF"/>
    <polygon points="44,78 60,78 58,90 46,90" fill="#3B5387"/>
    <!-- 左上眼睑刻面 -->
    <polygon points="26,64 74,64 72,78 28,78" fill="#E36E92"/>
    <line x1="25" y1="78" x2="73" y2="78" stroke="#2F3E42" stroke-width="3"/>
    <!-- 右眼下半眼白与半露瞳孔 -->
    <polygon points="88,78 132,78 124,94 94,94" fill="#FFFFFF"/>
    <polygon points="100,78 116,78 114,90 102,90" fill="#3B5387"/>
    <!-- 右上眼睑刻面 -->
    <polygon points="86,64 134,64 132,78 88,78" fill="#D45B81"/>
    <line x1="87" y1="78" x2="135" y2="78" stroke="#2F3E42" stroke-width="3"/>
  </svg>`,

  // 眼型：明亮（清透棱角眼 + 菱形星芒高光一对）
  thumb_eyes_bright: `<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
    <polygon points="18,46 80,38 80,122 18,114" fill="#F6A2B7"/>
    <polygon points="80,38 142,46 142,114 80,122" fill="#EC85A2"/>
    <!-- 左明亮眼 -->
    <polygon points="26,80 38,60 64,60 74,80 64,98 38,98" fill="#FFFFFF"/>
    <polygon points="51,64 64,79 51,94 38,79" fill="#3B5387"/>
    <polygon points="51,71 58,79 51,87 44,79" fill="#8E9BE0"/>
    <polygon points="46,71 50,67 54,71 50,75" fill="#FFFFFF"/>
    <polygon points="56,82 58.5,84.5 56,87 53.5,84.5" fill="#F7F6F1"/>
    <!-- 右明亮眼 -->
    <polygon points="86,80 96,60 122,60 134,80 122,98 96,98" fill="#FFFFFF"/>
    <polygon points="109,64 122,79 109,94 96,79" fill="#3B5387"/>
    <polygon points="109,71 116,79 109,87 102,79" fill="#8E9BE0"/>
    <polygon points="104,71 108,67 112,71 108,75" fill="#FFFFFF"/>
    <polygon points="114,82 116.5,84.5 114,87 111.5,84.5" fill="#F7F6F1"/>
  </svg>`,

  // 圆框眼镜（真）— 八边形拟圆细框 + 青绿淡反光片 + 粉色镜腿点缀
  thumb_glasses: `<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
    <polygon points="26,118 134,118 124,126 36,126" fill="#DCE8E5"/>
    <!-- 镜腿后延 -->
    <polygon points="20,76 34,62 40,66 24,80" fill="#F28CA6"/>
    <polygon points="140,76 126,62 120,66 136,80" fill="#E8628A"/>
    <!-- 左镜片淡青通透底与反光斜条 -->
    <polygon points="36,64 56,56 70,68 70,92 56,104 36,96 26,80" fill="#E8F5F3"/>
    <polygon points="40,66 50,62 42,96 34,92" fill="#FFFFFF"/>
    <!-- 右镜片淡青通透底与反光斜条 -->
    <polygon points="90,68 104,56 124,64 134,80 124,96 104,104 90,92" fill="#E8F5F3"/>
    <polygon points="98,64 108,60 100,96 92,92" fill="#FFFFFF"/>
    <!-- 深墨灰几何细框 -->
    <polygon points="36,64 56,56 70,68 70,92 56,104 36,96 26,80" stroke="#2F3E42" stroke-width="5" stroke-linejoin="miter"/>
    <polygon points="90,68 104,56 124,64 134,80 124,96 104,104 90,92" stroke="#2F3E42" stroke-width="5" stroke-linejoin="miter"/>
    <!-- 鼻梁折桥 -->
    <polyline points="70,76 80,71 90,76" stroke="#2F3E42" stroke-width="4.5" stroke-linejoin="miter"/>
    <!-- 铰链小色点 -->
    <rect x="21" y="74" width="6" height="6" fill="#4FB3A9"/>
    <rect x="133" y="74" width="6" height="6" fill="#4FB3A9"/>
  </svg>`,

  // 方框眼镜 — 建筑感棱角方框 + 薰衣草反光切面
  thumb_glasses_square: `<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
    <polygon points="24,118 136,118 126,126 34,126" fill="#DCE8E5"/>
    <!-- 左方镜片 -->
    <polygon points="24,62 72,62 70,102 28,102" fill="#EDF0FA"/>
    <polygon points="34,64 46,64 36,100 28,100" fill="#FFFFFF"/>
    <!-- 右方镜片 -->
    <polygon points="88,62 136,62 132,102 90,102" fill="#EDF0FA"/>
    <polygon points="98,64 110,64 100,100 92,100" fill="#FFFFFF"/>
    <!-- 上半加厚眉框 -->
    <polygon points="20,58 74,58 73,67 22,67" fill="#2F3E42"/>
    <polygon points="86,58 140,58 138,67 87,67" fill="#2F3E42"/>
    <!-- 下半细框 -->
    <polyline points="24,66 28,102 70,102 72,66" stroke="#2F3E42" stroke-width="4.5" stroke-linejoin="miter"/>
    <polyline points="88,66 90,102 132,102 136,66" stroke="#2F3E42" stroke-width="4.5" stroke-linejoin="miter"/>
    <!-- 平直鼻梁与薰衣草侧标 -->
    <rect x="72" y="64" width="16" height="5.5" fill="#2F3E42"/>
    <polygon points="20,58 28,58 28,67 20,67" fill="#8E9BE0"/>
    <polygon points="132,58 140,58 140,67 132,67" fill="#8E9BE0"/>
  </svg>`
});
