window.SHAHE_THUMBS = window.SHAHE_THUMBS || {};
Object.assign(window.SHAHE_THUMBS, {
  // 标准体型：均衡比例粉色切面半身 + 中轴虚线、肩线标尺与四角裁切小装饰（完整可见不被裁）
  thumb_body_std: `<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
  <!-- 中轴线、肩宽参考线与四角装饰框 -->
  <line x1="80" y1="10" x2="80" y2="150" stroke="#3FB5AE" stroke-width="1.4" stroke-dasharray="3 3" opacity="0.68"/>
  <line x1="26" y1="94" x2="134" y2="94" stroke="#52C1BD" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.56"/>
  <polyline points="20,28 20,16 32,16" stroke="#7F95AA" stroke-width="1.8" opacity="0.82"/>
  <polyline points="140,132 140,144 128,144" stroke="#7F95AA" stroke-width="1.8" opacity="0.82"/>
  <polygon points="134,24 138,28 134,32 130,28" fill="#52C1BD" opacity="0.85"/>
  <polygon points="26,132 30,136 26,140 22,136" fill="#F28CA6" opacity="0.85"/>

  <!-- 标准体型粉色切面小人半身 -->
  <polygon points="80,18 64,25 59,42 62,67 80,75" fill="#F8B0C2"/>
  <polygon points="80,18 96,25 101,42 98,67 80,75" fill="#F28CA6"/>
  <polygon points="96,25 101,42 98,67 90,63 92,40" fill="#DC6287"/>
  <polygon points="68,71 80,75 80,89 66,87" fill="#F28CA6"/>
  <polygon points="80,75 92,71 94,87 80,89" fill="#DC6287"/>
  <polygon points="42,95 66,87 80,89 80,146 47,146" fill="#F6A2B8"/>
  <polygon points="80,89 94,87 118,95 113,146 80,146" fill="#E87497"/>
  <polygon points="42,95 31,114 35,146 47,146 49,114" fill="#F28CA6"/>
  <polygon points="118,95 129,114 125,146 113,146 111,114" fill="#C94F75"/>
  <circle cx="71" cy="43" r="7.5" fill="#FFFFFF"/>
  <circle cx="89" cy="43" r="7.5" fill="#FFFFFF"/>
  <circle cx="71.5" cy="43" r="3.9" fill="#3B588F"/>
  <circle cx="88.5" cy="43" r="3.9" fill="#3B588F"/>
</svg>`,

  // 偏瘦体型：修长纤细粉色切面半身 + 左右收束虚线、星芒与菱点小装饰（完整可见不被裁）
  thumb_body_slim: `<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
  <!-- 左右修长参考虚线与内收刻度 -->
  <line x1="50" y1="14" x2="50" y2="148" stroke="#3FB5AE" stroke-width="1.4" stroke-dasharray="3 3" opacity="0.68"/>
  <line x1="110" y1="14" x2="110" y2="148" stroke="#3FB5AE" stroke-width="1.4" stroke-dasharray="3 3" opacity="0.68"/>
  <polyline points="38,108 46,112 38,116" stroke="#52C1BD" stroke-width="1.6" opacity="0.82"/>
  <polyline points="122,108 114,112 122,116" stroke="#52C1BD" stroke-width="1.6" opacity="0.82"/>
  <!-- 右上四芒小星与左上青菱 -->
  <polygon points="128,24 130.5,29.5 136,32 130.5,34.5 128,40 125.5,34.5 120,32 125.5,29.5" fill="#E71C54" opacity="0.88"/>
  <polygon points="32,38 36,42 32,46 28,42" fill="#52C1BD" opacity="0.82"/>

  <!-- 偏瘦体型粉色切面小人半身 -->
  <polygon points="80,16 67,22 63,40 66,66 80,74" fill="#F8B0C2"/>
  <polygon points="80,16 93,22 97,40 94,66 80,74" fill="#F28CA6"/>
  <polygon points="93,22 97,40 94,66 88,62 89,39" fill="#DC6287"/>
  <polygon points="71,70 80,74 80,91 70,89" fill="#F28CA6"/>
  <polygon points="80,74 89,70 90,89 80,91" fill="#DC6287"/>
  <polygon points="55,95 70,89 80,91 80,148 59,148" fill="#F6A2B8"/>
  <polygon points="80,91 90,89 105,95 101,148 80,148" fill="#E87497"/>
  <polygon points="55,95 48,115 51,148 59,148 60,115" fill="#F28CA6"/>
  <polygon points="105,95 112,115 109,148 101,148 100,115" fill="#C94F75"/>
  <circle cx="72.5" cy="41" r="6.8" fill="#FFFFFF"/>
  <circle cx="87.5" cy="41" r="6.8" fill="#FFFFFF"/>
  <circle cx="73" cy="41" r="3.6" fill="#3B588F"/>
  <circle cx="87" cy="41" r="3.6" fill="#3B588F"/>
</svg>`,

  // 壮实体型：宽肩厚实粉色切面半身 + 顶部肩宽卡尺线与角标装饰（完整可见不被裁）
  thumb_body_strong: `<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
  <!-- 宽肩测量卡尺线与左右角标 -->
  <polyline points="20,84 20,74 140,74 140,84" stroke="#3FB5AE" stroke-width="1.8" opacity="0.82"/>
  <polygon points="20,70 24,74 20,78 16,74" fill="#52C1BD"/>
  <polygon points="140,70 144,74 140,78 136,74" fill="#52C1BD"/>
  <polyline points="26,24 26,18 34,18" stroke="#7F95AA" stroke-width="1.6" opacity="0.72"/>
  <polyline points="134,24 134,18 126,18" stroke="#7F95AA" stroke-width="1.6" opacity="0.72"/>

  <!-- 壮实体型粉色切面小人半身 -->
  <polygon points="80,22 65,27 60,43 63,66 80,73" fill="#F8B0C2"/>
  <polygon points="80,22 95,27 100,43 97,66 80,73" fill="#F28CA6"/>
  <polygon points="95,27 100,43 97,66 90,62 91,41" fill="#DC6287"/>
  <polygon points="65,68 80,73 80,86 61,85" fill="#F28CA6"/>
  <polygon points="80,73 95,68 99,85 80,86" fill="#DC6287"/>
  <polygon points="30,92 61,85 80,86 80,146 39,146" fill="#F6A2B8"/>
  <polygon points="80,86 99,85 130,92 121,146 80,146" fill="#E87497"/>
  <polygon points="30,92 18,112 22,146 39,146 42,112" fill="#F28CA6"/>
  <polygon points="130,92 142,112 138,146 121,146 118,112" fill="#C94F75"/>
  <polygon points="48,108 80,115 112,108 80,122" fill="#DC6287" opacity="0.48"/>
  <circle cx="71" cy="44" r="7.2" fill="#FFFFFF"/>
  <circle cx="89" cy="44" r="7.2" fill="#FFFFFF"/>
  <circle cx="71.5" cy="44" r="3.8" fill="#3B588F"/>
  <circle cx="88.5" cy="44" r="3.8" fill="#3B588F"/>
</svg>`
});
