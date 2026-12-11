window.SHAHE_THUMBS = window.SHAHE_THUMBS || {};
Object.assign(window.SHAHE_THUMBS, {
  // 标准体型：粉色刻面小人半身轮廓（均衡比例）
  thumb_body_std: '<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">' +
    '<line x1="80" y1="14" x2="80" y2="148" stroke="#3FB5AE" stroke-width="1" stroke-dasharray="3 3" opacity="0.45"/>' +
    '<polyline points="24,26 24,18 32,18" stroke="#CFCAD6" stroke-width="1.2" opacity="0.6"/>' +
    '<polyline points="136,134 136,142 128,142" stroke="#CFCAD6" stroke-width="1.2" opacity="0.6"/>' +
    '<polygon points="80,22 65,28 60,44 63,68 80,76" fill="#F8B0C2"/>' +
    '<polygon points="80,22 95,28 100,44 97,68 80,76" fill="#F28CA6"/>' +
    '<polygon points="95,28 100,44 97,68 89,64 91,42" fill="#DC6287"/>' +
    '<polygon points="68,72 80,76 80,90 66,88" fill="#F28CA6"/>' +
    '<polygon points="80,76 92,72 94,88 80,90" fill="#DC6287"/>' +
    '<polygon points="44,96 66,88 80,90 80,144 48,144" fill="#F6A2B8"/>' +
    '<polygon points="80,90 94,88 116,96 112,144 80,144" fill="#E87497"/>' +
    '<polygon points="44,96 34,114 38,144 49,144 50,114" fill="#F28CA6"/>' +
    '<polygon points="116,96 126,114 122,144 111,144 110,114" fill="#C94F75"/>' +
    '<circle cx="71" cy="45" r="7.5" fill="#FFFFFF"/>' +
    '<circle cx="89" cy="45" r="7.5" fill="#FFFFFF"/>' +
    '<circle cx="71.5" cy="45" r="4" fill="#3B588F"/>' +
    '<circle cx="88.5" cy="45" r="4" fill="#3B588F"/>' +
    '<line x1="34" y1="96" x2="126" y2="96" stroke="#F2EFF5" stroke-width="1" stroke-dasharray="2 3" opacity="0.35"/>' +
    '</svg>',

  // 偏瘦体型：粉色刻面小人半身轮廓（修长纤细）
  thumb_body_slim: '<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">' +
    '<line x1="56" y1="18" x2="56" y2="144" stroke="#3FB5AE" stroke-width="1" stroke-dasharray="2 3" opacity="0.45"/>' +
    '<line x1="104" y1="18" x2="104" y2="144" stroke="#3FB5AE" stroke-width="1" stroke-dasharray="2 3" opacity="0.45"/>' +
    '<polygon points="80,18 68,24 64,41 67,66 80,74" fill="#F8B0C2"/>' +
    '<polygon points="80,18 92,24 96,41 93,66 80,74" fill="#F28CA6"/>' +
    '<polygon points="92,24 96,41 93,66 87,62 88,40" fill="#DC6287"/>' +
    '<polygon points="71,70 80,74 80,91 70,89" fill="#F28CA6"/>' +
    '<polygon points="80,74 89,70 90,89 80,91" fill="#DC6287"/>' +
    '<polygon points="56,95 70,89 80,91 80,146 60,146" fill="#F6A2B8"/>' +
    '<polygon points="80,91 90,89 104,95 100,146 80,146" fill="#E87497"/>' +
    '<polygon points="56,95 49,114 52,146 60,146 61,114" fill="#F28CA6"/>' +
    '<polygon points="104,95 111,114 108,146 100,146 99,114" fill="#C94F75"/>' +
    '<circle cx="72.5" cy="42" r="6.8" fill="#FFFFFF"/>' +
    '<circle cx="87.5" cy="42" r="6.8" fill="#FFFFFF"/>' +
    '<circle cx="73" cy="42" r="3.6" fill="#3B588F"/>' +
    '<circle cx="87" cy="42" r="3.6" fill="#3B588F"/>' +
    '<polygon points="124,28 125.5,31.5 129,33 125.5,34.5 124,38 122.5,34.5 119,33 122.5,31.5" fill="#F28CA6"/>' +
    '</svg>',

  // 壮实体型：粉色刻面小人半身轮廓（宽肩厚实）
  thumb_body_strong: '<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">' +
    '<polyline points="20,90 20,82 140,82 140,90" stroke="#3FB5AE" stroke-width="1.1" opacity="0.55"/>' +
    '<polygon points="80,26 65,31 60,46 63,68 80,75" fill="#F8B0C2"/>' +
    '<polygon points="80,26 95,31 100,46 97,68 80,75" fill="#F28CA6"/>' +
    '<polygon points="95,31 100,46 97,68 90,64 91,44" fill="#DC6287"/>' +
    '<polygon points="65,70 80,75 80,87 62,86" fill="#F28CA6"/>' +
    '<polygon points="80,75 95,70 98,86 80,87" fill="#DC6287"/>' +
    '<polygon points="30,93 62,86 80,87 80,145 40,145" fill="#F6A2B8"/>' +
    '<polygon points="80,87 98,86 130,93 120,145 80,145" fill="#E87497"/>' +
    '<polygon points="30,93 18,112 22,145 40,145 43,112" fill="#F28CA6"/>' +
    '<polygon points="130,93 142,112 138,145 120,145 117,112" fill="#C94F75"/>' +
    '<polygon points="48,108 80,115 112,108 80,121" fill="#DC6287" opacity="0.45"/>' +
    '<circle cx="71" cy="47" r="7.2" fill="#FFFFFF"/>' +
    '<circle cx="89" cy="47" r="7.2" fill="#FFFFFF"/>' +
    '<circle cx="71.5" cy="47" r="3.8" fill="#3B588F"/>' +
    '<circle cx="88.5" cy="47" r="3.8" fill="#3B588F"/>' +
    '</svg>',

  // 短发（真）：利落碎切短发 + 青绿折光与细线参考轮廓
  thumb_hair: '<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">' +
    '<polygon points="56,74 80,68 104,74 100,116 80,130 60,116" fill="#2A2838" stroke="#6E6882" stroke-width="1.2"/>' +
    '<polygon points="80,26 52,38 42,64 46,96 58,86 64,62 80,54" fill="#CFCAD6"/>' +
    '<polygon points="80,26 108,38 118,64 114,96 102,86 96,62 80,54" fill="#9A93AE"/>' +
    '<polygon points="52,38 80,26 76,48 56,56" fill="#F2EFF5"/>' +
    '<polygon points="62,56 76,48 72,72 56,66" fill="#3FB5AE"/>' +
    '<polygon points="76,48 94,54 88,74 72,72" fill="#7ADBD5"/>' +
    '<polygon points="94,54 110,56 108,78 96,70" fill="#6D6682"/>' +
    '<polygon points="108,38 118,64 114,96 104,76" fill="#544E68"/>' +
    '<polyline points="28,34 28,24 38,24" stroke="#F28CA6" stroke-width="1.3"/>' +
    '<polygon points="126,32 128,36.5 132.5,38.5 128,40.5 126,45 124,40.5 119.5,38.5 124,36.5" fill="#F28CA6"/>' +
    '</svg>',

  // 长发：中分垂坠长刻面发片 + 粉色发卡棱片
  thumb_hair_long: '<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">' +
    '<polygon points="60,68 80,62 100,68 96,106 80,118 64,106" fill="#2A2838" stroke="#6E6882" stroke-width="1.1"/>' +
    '<polygon points="80,22 50,34 38,68 34,136 56,142 62,84 64,58 80,48" fill="#CFCAD6"/>' +
    '<polygon points="80,22 110,34 122,68 126,136 104,142 98,84 96,58 80,48" fill="#8C85A3"/>' +
    '<polygon points="50,34 80,22 76,46 56,56" fill="#F2EFF5"/>' +
    '<polygon points="38,68 58,64 56,142 34,136" fill="#A9A2BD"/>' +
    '<polygon points="102,64 122,68 126,136 104,142" fill="#635D7A"/>' +
    '<polygon points="64,46 80,42 74,68 60,64" fill="#F2EFF5"/>' +
    '<polygon points="80,42 96,46 100,64 86,68" fill="#B5AFC9"/>' +
    '<polygon points="48,54 64,50 66,57 50,61" fill="#F28CA6"/>' +
    '<polygon points="56,52 64,50 66,57 58,59" fill="#E8628A"/>' +
    '<line x1="26" y1="138" x2="134" y2="138" stroke="#3FB5AE" stroke-width="1" stroke-dasharray="3 3" opacity="0.5"/>' +
    '</svg>',

  // 卷发：几何蓬松叠浪卷发 + 青绿与银白交错刻面
  thumb_hair_curly: '<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">' +
    '<polygon points="60,70 80,64 100,70 96,112 80,124 64,112" fill="#2A2838" stroke="#6E6882" stroke-width="1.1"/>' +
    '<polygon points="80,20 56,28 46,48 60,58 80,50" fill="#F2EFF5"/>' +
    '<polygon points="80,20 104,28 114,48 100,58 80,50" fill="#CFCAD6"/>' +
    '<polygon points="46,48 30,66 40,86 58,76 60,58" fill="#7ADBD5"/>' +
    '<polygon points="40,86 28,108 44,128 60,114 58,76" fill="#3FB5AE"/>' +
    '<polygon points="44,128 62,134 64,112 54,106" fill="#247A76"/>' +
    '<polygon points="114,48 130,66 120,86 102,76 100,58" fill="#3FB5AE"/>' +
    '<polygon points="120,86 132,108 116,128 100,114 102,76" fill="#257D78"/>' +
    '<polygon points="116,128 98,134 96,112 106,106" fill="#1B5B58"/>' +
    '<polygon points="60,50 80,44 74,64 56,62" fill="#CFCAD6"/>' +
    '<polygon points="80,44 100,50 104,62 86,64" fill="#9A93AE"/>' +
    '<polygon points="128,34 130,38 134,40 130,42 128,46 126,42 122,40 126,38" fill="#F28CA6"/>' +
    '</svg>',

  // 马尾：高束凌厉马尾 + 粉红束发环与动势细线
  thumb_hair_ponytail: '<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">' +
    '<polygon points="44,74 66,68 88,74 84,114 66,126 48,114" fill="#2A2838" stroke="#6E6882" stroke-width="1.1"/>' +
    '<polygon points="66,30 40,42 34,68 44,86 52,66 66,56" fill="#F2EFF5"/>' +
    '<polygon points="66,30 92,40 96,68 86,80 80,62 66,56" fill="#B6B0C9"/>' +
    '<polygon points="52,56 76,50 70,68 48,68" fill="#CFCAD6"/>' +
    '<polygon points="88,42 104,34 108,46 92,54" fill="#F28CA6"/>' +
    '<polygon points="96,38 104,34 108,46 100,50" fill="#E8628A"/>' +
    '<polygon points="104,36 128,44 138,76 122,92 104,62" fill="#CFCAD6"/>' +
    '<polygon points="104,36 128,44 122,64 104,52" fill="#F2EFF5"/>' +
    '<polygon points="122,64 138,76 130,118 112,134 114,96" fill="#8C85A3"/>' +
    '<polygon points="104,62 122,92 112,134 102,114" fill="#5D5773"/>' +
    '<path d="M108 26 L136 38 L144 64" stroke="#3FB5AE" stroke-width="1.2" stroke-dasharray="4 3" fill="none"/>' +
    '</svg>',

  // 棒球帽（真）：四分之三侧视棱面帽冠 + 粉色折角帽檐与青绿徽章
  thumb_cap: '<svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">' +
    '<polyline points="20,40 20,28 32,28" stroke="#CFCAD6" stroke-width="1.2" opacity="0.6"/>' +
    '<polyline points="140,120 140,132 128,132" stroke="#CFCAD6" stroke-width="1.2" opacity="0.6"/>' +
    '<polygon points="68,42 78,42 76,48 70,48" fill="#3FB5AE"/>' +
    '<polygon points="73,46 42,56 26,86 58,92 73,62" fill="#F2EFF5"/>' +
    '<polygon points="73,46 104,54 114,88 73,92 73,62" fill="#CFCAD6"/>' +
    '<polygon points="104,54 118,74 114,88 94,88 94,64" fill="#8D86A1"/>' +
    '<polygon points="26,86 73,92 114,88 112,98 73,102 28,95" fill="#423E52"/>' +
    '<polygon points="73,92 114,88 144,104 128,118 82,112" fill="#F28CA6"/>' +
    '<polygon points="94,90 114,88 144,104 128,118 106,108" fill="#E8628A"/>' +
    '<polygon points="73,92 82,112 128,118 118,122 72,114" fill="#B83B64"/>' +
    '<polygon points="88,62 96,70 88,78 80,70" fill="#3FB5AE"/>' +
    '<polygon points="88,66 92,70 88,74 84,70" fill="#14131A"/>' +
    '<line x1="22" y1="112" x2="54" y2="112" stroke="#3FB5AE" stroke-width="1.2"/>' +
    '</svg>'
});
